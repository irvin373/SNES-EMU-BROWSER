import { Fragment } from "react";
import { COPY } from "@/app/copy";
import styles from "./ControlsLegend.module.css";

export function ControlsLegend() {
  return (
    <aside className={styles.legend} aria-label={COPY.controls.title}>
      <p className={styles.title}>{COPY.controls.title}</p>
      <dl className={styles.list}>
        {COPY.controls.items.map((item) => (
          <Fragment key={item.label}>
            <dt>{item.label}</dt>
            <dd>
              {item.keys.map((key) => (
                <kbd key={key} className={styles.kbd}>
                  {key}
                </kbd>
              ))}
            </dd>
          </Fragment>
        ))}
      </dl>
      <p className={styles.note}>{COPY.controls.note}</p>
    </aside>
  );
}
