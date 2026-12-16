"use client";

import { COPY } from "@/app/copy";
import { useConsole } from "@/app/useConsole";
import { ControlsLegend } from "@/ui/ControlsLegend/ControlsLegend";
import { CrtFrame } from "@/ui/CrtFrame/CrtFrame";
import { Osd } from "@/ui/Osd/Osd";
import { PanelButton } from "@/ui/PanelButton/PanelButton";
import { RomDropZone } from "@/ui/RomDropZone/RomDropZone";
import styles from "./page.module.css";

export default function HomePage() {
  const {
    status,
    muted,
    fileName,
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
  } = useConsole();

  const panelButtons = (
    <>
      <PanelButton
        label={COPY.panel.pause}
        pressed={status === "paused"}
        disabled={!isGameRunning}
        onClick={togglePause}
      />
      <PanelButton
        label={COPY.panel.restart}
        disabled={!isGameRunning}
        onClick={restart}
      />
      <PanelButton
        label={COPY.panel.fullscreen}
        disabled={!isGameRunning}
        onClick={() => {
          void requestFullscreen();
        }}
      />
      <PanelButton
        label={COPY.panel.sound}
        pressed={muted}
        disabled={!isGameRunning}
        onClick={toggleMute}
      />
    </>
  );

  return (
    <main className={styles.stage}>
      <CrtFrame
        isOn={isGameRunning}
        screenRef={screenRef}
        buttons={panelButtons}
      >
        <canvas
          ref={canvasRef}
          className={!isGameRunning ? styles.canvasIdle : undefined}
        />

        {status === "unsupported" ? (
          <Osd
            variant="error"
            title={COPY.osd.unsupportedTitle}
            text={COPY.osd.unsupportedText}
          />
        ) : !isGameRunning ? (
          <RomDropZone
            status={
              status === "loading"
                ? "loading"
                : status === "invalid-file"
                  ? "invalid"
                  : "idle"
            }
            fileName={fileName}
            onFile={(file) => {
              void selectFile(file);
            }}
            onLoadDemo={() => {
              void loadDemoRom();
            }}
            onResetInvalid={resetInvalid}
          />
        ) : null}

        {status === "paused" ? (
          <Osd
            variant="paused"
            title={COPY.osd.pausedTitle}
            hint={COPY.osd.pausedHint}
          />
        ) : null}

        {isGameRunning && muted ? (
          <Osd variant="corner" title={COPY.osd.mutedCorner} />
        ) : null}
      </CrtFrame>

      <ControlsLegend />
    </main>
  );
}
