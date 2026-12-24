import { useId } from "react";
import { useDialog } from "../util/useDialog";
import styles from "./ConfirmDialog.module.css";

/**
 * Confirmation dialog for actions that cannot be undone (delete, decline).
 * `accent` is the red lead word of the heading, `title` the rest; `text` explains.
 */
export default function ConfirmDialog({
  accent,
  title,
  text,
  confirmLabel,
  isOpen,
  onCancel,
  onConfirm,
}) {
  const dialogRef = useDialog(isOpen);
  const headingId = useId();

  return (
    <dialog
      ref={dialogRef}
      className={`modal modal--danger ${styles.dialog}`}
      aria-labelledby={headingId}
      closedby="any"
      onClose={onCancel}
    >
      <h2 id={headingId} className="modal__title">
        <span className={styles.accent}>{accent}</span> {title}
      </h2>
      <p className={`modal__text ${styles.text}`}>{text}</p>
      <div className="modal__actions">
        <button type="button" className="btn--danger" onClick={onConfirm}>
          {confirmLabel}
        </button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </dialog>
  );
}
