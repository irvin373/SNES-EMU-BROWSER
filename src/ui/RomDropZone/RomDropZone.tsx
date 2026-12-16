import {
  type ChangeEvent,
  type DragEvent,
  useRef,
  useState,
} from "react";
import { COPY } from "@/app/copy";
import { Osd } from "@/ui/Osd/Osd";
import styles from "./RomDropZone.module.css";

export type RomDropZoneStatus = "idle" | "loading" | "invalid";

export interface RomDropZoneProps {
  onFile: (file: File) => void;
  onLoadDemo?: () => void;
  status?: RomDropZoneStatus;
  fileName?: string;
  onResetInvalid?: () => void;
}

export function RomDropZone({
  onFile,
  onLoadDemo,
  status = "idle",
  fileName,
  onResetInvalid,
}: RomDropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const dragDepthRef = useRef(0);
  const [isDragOver, setIsDragOver] = useState(false);

  const isLoading = status === "loading";

  const openFilePicker = () => {
    inputRef.current?.click();
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file) {
      onFile(file);
    }
  };

  const handleDragEnter = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (isLoading) {
      return;
    }
    dragDepthRef.current += 1;
    setIsDragOver(true);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (isLoading) {
      return;
    }
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
    if (dragDepthRef.current === 0) {
      setIsDragOver(false);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    dragDepthRef.current = 0;
    setIsDragOver(false);
    if (isLoading) {
      return;
    }

    const files = event.dataTransfer?.files;
    if (!files || files.length === 0) {
      return;
    }
    if (files.length > 1) {
      onFile(new File([], ""));
      return;
    }
    onFile(files[0]);
  };

  return (
    <div
      className={`${styles.dropzone} ${isDragOver ? styles.dropzoneOver : ""}`.trim()}
      data-testid="rom-dropzone"
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".sfc,.smc"
        hidden
        onChange={handleInputChange}
      />

      {isLoading ? (
        <Osd title={COPY.osd.loadingTitle} hint={fileName} />
      ) : isDragOver ? (
        <Osd title={COPY.osd.dropOverTitle} />
      ) : status === "invalid" ? (
        <Osd
          variant="error"
          title={COPY.osd.invalidFileTitle}
          text={COPY.osd.invalidFileText}
          actionLabel={COPY.osd.pickAnotherRomButton}
          onAction={onResetInvalid ?? openFilePicker}
        />
      ) : (
        <Osd
          title={COPY.osd.noSignalTitle}
          text={COPY.osd.noSignalText}
          actionLabel={COPY.osd.pickRomButton}
          onAction={openFilePicker}
          secondaryActionLabel={onLoadDemo ? COPY.demo.loadButton : undefined}
          onSecondaryAction={onLoadDemo}
          hint={COPY.osd.noSignalHint}
        />
      )}
    </div>
  );
}
