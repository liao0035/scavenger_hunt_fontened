import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
// Components
import LoginBtn from "./loginbtn.jsx";
// style
import styles from "./loginmodal.module.css";

/** Modal telling guests they must log in to view this content */
export default function LoginModal() {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const nav = useNavigate();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      // React's autoFocus runs before the dialog opens, so focus Close here
      closeRef.current.focus();
    }
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={`modal modal--login ${styles.dialog}`}
      closedby="any"
      aria-labelledby="login-modal-title"
      onClose={() => nav("/home")} // Esc / close button / click outside -> back home
    >
      <form method="dialog" className="modal__stack">
        <h1 id="login-modal-title" className="modal__title">
          Login required
        </h1>
        <p className="modal__text">
          Please log in with Google to view this listing.
        </p>
        <div className="modal__actions">
          <button type="submit" ref={closeRef} className="btn--outline">
            Close
          </button>
          <LoginBtn className="btn" />
        </div>
      </form>
    </dialog>
  );
}
