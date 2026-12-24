import { useEffect, useRef } from "react";

/** Keeps a native <dialog> in sync with an `isOpen` flag; returns the ref to attach */
export function useDialog(isOpen) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return dialogRef;
}
