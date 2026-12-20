import { useEffect, useRef } from "react";
// icon
import closeIcon from "../assets/close.svg";
import Icon from "./Icon.jsx";
// style
import styles from "./SideDrawer.module.css";

/**
 * Panel that slides in from `side` ("left" or "right"). It covers the whole
 * screen, unless `compact` turns it into a side panel (left only).
 */
export default function SideDrawer({
  isOpen,
  onClose,
  label,
  compact = false,
  side = "left",
  children,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (isOpen) {
      delete dialog.dataset.closing;
      if (!dialog.open) dialog.showModal();
      return;
    }

    if (!dialog.open) return;

    // Keep the dialog open until the slide-out finishes. Closing it right away
    // would skip the animation in Safari and Firefox.
    dialog.dataset.closing = "";
    const animations = dialog.getAnimations();
    Promise.allSettled(animations.map((item) => item.finished)).then(() => {
      // the panel may have been reopened while it was sliding out
      if ("closing" in dialog.dataset) dialog.close();
    });
  }, [isOpen]);

  // Esc: run the same slide-out instead of closing instantly
  function handleCancel(ev) {
    ev.preventDefault();
    onClose();
  }

  // Safari has no closedby support: close on a click outside the panel
  function handleClick(ev) {
    const dialog = dialogRef.current;
    if ("closedBy" in HTMLDialogElement.prototype) return;
    if (ev.target !== dialog) return;
    if (ev.clientX > dialog.getBoundingClientRect().right) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className={`${styles.drawer} ${compact ? styles.compact : ""} ${
        side === "right" ? styles.fromRight : ""
      }`}
      aria-label={label}
      closedby="any"
      onClick={handleClick}
      onCancel={handleCancel}
      onClose={onClose}
    >
      <div className={styles.closeRow}>
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close"
        >
          <Icon src={closeIcon} />
        </button>
      </div>
      <div className={styles.content}>{children}</div>
    </dialog>
  );
}
