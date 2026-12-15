import styles from "./PanelButton.module.css";

export interface PanelButtonProps {
  label: string;
  onClick: () => void;
  pressed?: boolean;
  disabled?: boolean;
}

export function PanelButton({
  label,
  onClick,
  pressed,
  disabled = false,
}: PanelButtonProps) {
  return (
    <button
      type="button"
      className={styles.button}
      onClick={onClick}
      aria-pressed={pressed}
      disabled={disabled}
    >
      <span className={styles.cap} aria-hidden="true" />
      {label}
    </button>
  );
}
