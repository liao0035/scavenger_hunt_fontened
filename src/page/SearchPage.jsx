import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
// Components
import SearchPanelForm from "../components/SearchPanelForm.jsx";
// icon
import closeIcon from "../assets/close.svg";
import Icon from "../components/Icon.jsx";
// style
import styles from "./SearchPage.module.css";

/** Full page search (desktop) */
export default function SearchPage() {
  const nav = useNavigate();
  const location = useLocation();
  const inputRef = useRef(null);
  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;
    inputRef.current.focus();
    return () => {
      isMounted.current = false;
    };
  }, []);

  // go back to the previous page, or home if /search was opened directly
  function handleClose() {
    if (location.key === "default") nav("/home");
    else nav(-1);
  }

  // skip if the user already left while the results were loading
  function handleSubmitted() {
    if (isMounted.current) nav("/home");
  }

  return (
    <main className={styles.page}>
      <div className={styles.closeRow}>
        <button
          type="button"
          className={styles.closeButton}
          onClick={handleClose}
          aria-label="Close"
        >
          <Icon src={closeIcon} />
        </button>
      </div>
      <div className={styles.content}>
        <SearchPanelForm inputRef={inputRef} onSubmitted={handleSubmitted} />
      </div>
    </main>
  );
}
