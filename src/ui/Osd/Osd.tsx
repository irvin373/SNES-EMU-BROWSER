import styles from "./Osd.module.css";

export type OsdVariant = "center" | "paused" | "error" | "corner";

export interface OsdProps {
  title: string;
  variant?: OsdVariant;
  text?: string;
  hint?: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
}

export function Osd({
  title,
  variant = "center",
  text,
  hint,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
}: OsdProps) {
  if (variant === "corner") {
    return (
      <div className={`${styles.osd} ${styles.corner}`} role="status">
        {title}
      </div>
    );
  }

  const variantClass =
    variant === "paused"
      ? styles.paused
      : variant === "error"
        ? styles.error
        : "";
  const role = variant === "error" ? "alert" : "status";
  const hasPrimaryAction = Boolean(actionLabel && onAction);
  const hasSecondaryAction = Boolean(
    secondaryActionLabel && onSecondaryAction,
  );

  return (
    <div className={`${styles.osd} ${variantClass}`.trim()} role={role}>
      <p className={styles.title}>{title}</p>
      {text ? <p className={styles.text}>{text}</p> : null}
      {hasPrimaryAction || hasSecondaryAction ? (
        <div className={styles.actions}>
          {actionLabel && onAction ? (
            <button
              type="button"
              className={styles.actionButton}
              onClick={onAction}
            >
              {actionLabel}
            </button>
          ) : null}
          {secondaryActionLabel && onSecondaryAction ? (
            <button
              type="button"
              className={styles.secondaryActionButton}
              onClick={onSecondaryAction}
            >
              {secondaryActionLabel}
            </button>
          ) : null}
        </div>
      ) : null}
      {hint ? <p className={styles.hint}>{hint}</p> : null}
    </div>
  );
}
