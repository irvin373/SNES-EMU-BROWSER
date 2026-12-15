import type { ReactNode, Ref } from "react";
import { COPY } from "@/app/copy";
import styles from "./CrtFrame.module.css";

export interface CrtFrameProps {
  isOn: boolean;
  screenRef?: Ref<HTMLDivElement>;
  buttons?: ReactNode;
  children?: ReactNode;
}

export function CrtFrame({
  isOn,
  screenRef,
  buttons,
  children,
}: CrtFrameProps) {
  return (
    <div className={`${styles.crt} ${isOn ? styles.crtOn : ""}`.trim()}>
      <div className={styles.bezel}>
        <div
          ref={screenRef}
          className={styles.screen}
          data-testid="crt-screen"
        >
          {children}
        </div>
      </div>
      <div className={styles.panel}>
        <div className={styles.plate}>
          <span
            className={`${styles.led} ${isOn ? styles.ledOn : ""}`.trim()}
            data-testid="crt-led"
            data-on={isOn ? "true" : "false"}
            aria-hidden="true"
          />
          {COPY.brand}
        </div>
        <div className={styles.buttons}>{buttons}</div>
      </div>
    </div>
  );
}
