import { useEffect, useId, useRef } from "react";
import styles from "./DeleteDialog.module.css";

/** Confirmation dialog shown before a listing is permanently removed */
export default function DeleteDialog({ title, isOpen, onCancel, onConfirm }) {
  const dialogRef = useRef(null);
  const headingId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={headingId}
      closedby="any"
      onClose={onCancel}
    >
      <h2 id={headingId} className={styles.title}>
        <span className={styles.accent}>Delete</span> &quot;{title}&quot;?
      </h2>
      <p className={styles.text}>
        This action cannot be undone. This listing will be permanently removed
        from Scavenger Hunt.
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.danger} onClick={onConfirm}>
          Delete
        </button>
        <button type="button" className={styles.cancel} onClick={onCancel}>
          Cancel
        </button>
      </div>
    </dialog>
  );
}
