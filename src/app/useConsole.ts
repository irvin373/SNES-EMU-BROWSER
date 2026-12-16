import {
  type RefObject,
  useCallback,
  useEffect,
  useReducer,
  useRef,
  useSyncExternalStore,
} from "react";
import { COPY } from "@/app/copy";
import {
  createEmulator as defaultCreateEmulator,
  type EmulatorController,
} from "@/emulator/emulator";
import { validateRom } from "@/emulator/romFile";
import { isSupported as defaultIsSupported } from "@/emulator/support";

export type ConsoleStatus =
  | "no-signal"
  | "loading"
  | "playing"
  | "paused"
  | "invalid-file"
  | "unsupported";

export interface ConsoleState {
  status: Exclude<ConsoleStatus, "unsupported">;
  muted: boolean;
  fileName: string | undefined;
}

export type ConsoleAction =
  | { type: "LOAD_START"; fileName: string }
  | { type: "LOAD_SUCCESS" }
  | { type: "LOAD_INVALID" }
  | { type: "RESET_INVALID" }
  | { type: "PAUSE" }
  | { type: "RESUME" }
  | { type: "RESTART" }
  | { type: "SET_MUTED"; muted: boolean };

export const initialConsoleState: ConsoleState = {
  status: "no-signal",
  muted: false,
  fileName: undefined,
};

export function consoleReducer(
  state: ConsoleState,
  action: ConsoleAction,
): ConsoleState {
  switch (action.type) {
    case "LOAD_START":
      return {
        ...state,
        status: "loading",
        fileName: action.fileName,
      };
    case "LOAD_SUCCESS":
      return {
        ...state,
        status: "playing",
      };
    case "LOAD_INVALID":
      return {
        ...state,
        status: "invalid-file",
        fileName: undefined,
      };
    case "RESET_INVALID":
      if (state.status !== "invalid-file") {
        return state;
      }
      return {
        ...state,
        status: "no-signal",
        fileName: undefined,
      };
    case "PAUSE":
      if (state.status !== "playing") {
        return state;
      }
      return {
        ...state,
        status: "paused",
      };
    case "RESUME":
      if (state.status !== "paused") {
        return state;
      }
      return {
        ...state,
        status: "playing",
      };
    case "RESTART":
      if (state.status !== "playing" && state.status !== "paused") {
        return state;
      }
      return {
        ...state,
        status: "playing",
      };
    case "SET_MUTED":
      return {
        ...state,
        muted: action.muted,
      };
  }
}

export function getPageTitle(status: ConsoleStatus): string {
  switch (status) {
    case "no-signal":
    case "loading":
      return COPY.pageTitles.noSignal;
    case "playing":
      return COPY.pageTitles.playing;
    case "paused":
      return COPY.pageTitles.paused;
    case "invalid-file":
      return COPY.pageTitles.invalidFile;
    case "unsupported":
      return COPY.pageTitles.unsupported;
  }
}

export interface UseConsoleDependencies {
  createEmulator?: () => EmulatorController;
  isSupported?: () => boolean;
  fetchRom?: (url: string) => Promise<Response>;
}

export interface UseConsoleResult {
  status: ConsoleStatus;
  muted: boolean;
  fileName: string | undefined;
  isGameRunning: boolean;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  screenRef: RefObject<HTMLDivElement | null>;
  selectFile: (file: File) => Promise<void>;
  loadDemoRom: () => Promise<void>;
  resetInvalid: () => void;
  togglePause: () => void;
  restart: () => void;
  toggleMute: () => void;
  requestFullscreen: () => Promise<void>;
}

export function getDemoRomUrl(): string {
  const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const basePath = rawBasePath.endsWith("/")
    ? rawBasePath.slice(0, -1)
    : rawBasePath;
  return `${basePath}/${COPY.demo.fileName}`;
}

const defaultFetchRom = (url: string) => fetch(url);
const subscribeNoop = () => () => {};
const getServerSupportSnapshot = () => true;

export function useConsole(
  deps: UseConsoleDependencies = {},
): UseConsoleResult {
  const createEmulatorFn = deps.createEmulator ?? defaultCreateEmulator;
  const isSupportedFn = deps.isSupported ?? defaultIsSupported;
  const fetchRomFn = deps.fetchRom ?? defaultFetchRom;

  const supported = useSyncExternalStore(
    subscribeNoop,
    isSupportedFn,
    getServerSupportSnapshot,
  );

  const [state, dispatch] = useReducer(consoleReducer, initialConsoleState);
  const emulatorRef = useRef<EmulatorController | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const screenRef = useRef<HTMLDivElement | null>(null);
  const mountedRef = useRef(true);

  const getEmulator = useCallback((): EmulatorController => {
    if (!emulatorRef.current) {
      emulatorRef.current = createEmulatorFn();
    }
    return emulatorRef.current;
  }, [createEmulatorFn]);

  const status: ConsoleStatus = supported ? state.status : "unsupported";
  const isGameRunning = status === "playing" || status === "paused";

  useEffect(() => {
    document.title = getPageTitle(status);
  }, [status]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      emulatorRef.current?.exit();
      emulatorRef.current = null;
    };
  }, []);

  const selectFile = useCallback(
    async (file: File): Promise<void> => {
      if (!supported) {
        return;
      }

      const validation = validateRom(file);
      if (!validation.ok) {
        emulatorRef.current?.exit();
        dispatch({ type: "LOAD_INVALID" });
        return;
      }

      const canvas = canvasRef.current;
      if (!canvas) {
        dispatch({ type: "LOAD_INVALID" });
        return;
      }

      dispatch({ type: "LOAD_START", fileName: file.name });

      try {
        const emulator = getEmulator();
        await emulator.launch(file, canvas);
        if (mountedRef.current) {
          dispatch({ type: "LOAD_SUCCESS" });
        }
      } catch {
        emulatorRef.current?.exit();
        if (mountedRef.current) {
          dispatch({ type: "LOAD_INVALID" });
        }
      }
    },
    [getEmulator, supported],
  );

  const resetInvalid = useCallback(() => {
    dispatch({ type: "RESET_INVALID" });
  }, []);

  const loadDemoRom = useCallback(async (): Promise<void> => {
    if (!supported || state.status === "loading") {
      return;
    }

    dispatch({ type: "LOAD_START", fileName: COPY.demo.fileName });

    try {
      const response = await fetchRomFn(getDemoRomUrl());
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const buffer = await response.arrayBuffer();
      if (!mountedRef.current) {
        return;
      }
      const file = new File([buffer], COPY.demo.fileName);
      await selectFile(file);
    } catch {
      emulatorRef.current?.exit();
      if (mountedRef.current) {
        dispatch({ type: "LOAD_INVALID" });
      }
    }
  }, [fetchRomFn, selectFile, state.status, supported]);

  const togglePause = useCallback(() => {
    if (status === "playing") {
      getEmulator().pause();
      dispatch({ type: "PAUSE" });
    } else if (status === "paused") {
      getEmulator().resume();
      dispatch({ type: "RESUME" });
    }
  }, [getEmulator, status]);

  const restart = useCallback(() => {
    if (status !== "playing" && status !== "paused") {
      return;
    }
    getEmulator().restart();
    dispatch({ type: "RESTART" });
  }, [getEmulator, status]);

  const toggleMute = useCallback(() => {
    if (status !== "playing" && status !== "paused") {
      return;
    }
    const nextMuted = !state.muted;
    getEmulator().setMuted(nextMuted);
    dispatch({ type: "SET_MUTED", muted: nextMuted });
  }, [getEmulator, state.muted, status]);

  const requestFullscreen = useCallback(async () => {
    if (status !== "playing" && status !== "paused") {
      return;
    }
    const screenElement = screenRef.current;
    if (!screenElement) {
      return;
    }
    if (document.fullscreenElement === screenElement) {
      await document.exitFullscreen?.();
      return;
    }
    await screenElement.requestFullscreen?.();
  }, [status]);

  return {
    status,
    muted: state.muted,
    fileName: state.fileName,
    isGameRunning,
    canvasRef,
    screenRef,
    selectFile,
    loadDemoRom,
    resetInvalid,
    togglePause,
    restart,
    toggleMute,
    requestFullscreen,
  };
}
