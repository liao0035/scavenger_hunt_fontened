import { useState } from "react";
// Context
import { useListing } from "../context/listing.provider.jsx";
// icon
import searchIcon from "../assets/searchSmall.svg";
import loadingIcon from "../assets/loading.svg";
import Icon from "./Icon.jsx";
// style
import styles from "./SearchPanelForm.module.css";

/** Search form shared by the mobile panel and the desktop page */
export default function SearchPanelForm({
  inputRef,
  onSubmitStart,
  onSubmitted,
}) {
  const { fetchAllListing, updateQuery } = useListing();
  const [term, setTerm] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  function handleChange(ev) {
    setTerm(ev.target.value);
    updateQuery(ev.target.value);
  }

  // show the loading state until the results arrive
  async function handleSubmit(ev) {
    ev.preventDefault();
    if (isProcessing) return;
    setIsProcessing(true);
    onSubmitStart?.();
    await fetchAllListing();
    setIsProcessing(false);
    onSubmitted();
  }

  return (
    <form role="search" className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <Icon src={searchIcon} />
        <input
          ref={inputRef}
          type="search"
          name="search"
          className={styles.input}
          value={term}
          placeholder="Search"
          aria-label="Search"
          autoComplete="off"
          enterKeyHint="search"
          onChange={handleChange}
        />
      </div>

      {term.trim() && (
        <button
          type="submit"
          className={styles.resultsButton}
          aria-disabled={isProcessing}
        >
          {isProcessing ? (
            <>
              Processing
              <img className={styles.spinner} src={loadingIcon} alt="" />
            </>
          ) : (
            `See all results for “${term.trim()}”`
          )}
        </button>
      )}
    </form>
  );
}
