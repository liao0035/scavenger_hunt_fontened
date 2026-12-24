import { Link } from "react-router-dom";
import styles from "./ListingLayout.module.css";

/**
 * Card layout shared by the lists and the detail page.
 * `to` turns the whole card into a link; `children` are the action buttons.
 * `details` (schedule info) can be folded into a "Detail" accordion with `isCollapsible`.
 * `note` is an optional second line under the status.
 * `showOwner` adds "It is <name>’s List" (only for a visitor opening an available listing).
 * `statusText` is already worded for the viewer (see getStatusLabel).
 * `isSummary` is the card of the home page: no status text, note or schedule
 * (only the image, title, description and buttons).
 */
export default function ListingLayout({
  listing,
  showOwner,
  statusText,
  note,
  to,
  details,
  isCollapsible,
  isSummary,
  children,
}) {
  const ownerName = listing.owner?.name || "the seller";

  return (
    <article className={`${styles.card} ${isSummary ? styles.summary : ""}`}>
      <img
        className={styles.media}
        src={listing.images[0]}
        alt={to ? "" : listing.title}
      />
      <div className={styles.body}>
        <div className={styles.text}>
          <h2>
            {to ? (
              <Link to={to} className={styles.cardLink}>
                {listing.title}
              </Link>
            ) : (
              listing.title
            )}
          </h2>
          <p
            className={`${styles.description} ${to ? styles.clamp : ""}`}
          >
            {listing.description}
          </p>
          {statusText && <p className={styles.status}>{statusText}</p>}
          {note && <p className={styles.note}>{note}</p>}
          {showOwner && (
            <p className={styles.owner}>It is {ownerName}’s List</p>
          )}
        </div>
        {details &&
          (isCollapsible ? (
            <details className={styles.accordion}>
              <summary>Detail</summary>
              <div className={`${styles.accordionBody} ${styles.schedule}`}>
                {details}
              </div>
            </details>
          ) : (
            <div className={`${styles.schedule} ${styles.scheduleLine}`}>
              {details}
            </div>
          ))}
        {children && <div className={styles.actions}>{children}</div>}
      </div>
    </article>
  );
}
