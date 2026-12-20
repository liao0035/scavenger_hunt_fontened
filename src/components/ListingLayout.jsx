import { Link } from "react-router-dom";
import styles from "./ListingLayout.module.css";

/**
 * Card layout shared by the lists and the detail page.
 * `to` turns the whole card into a link; `children` are the action buttons.
 */
export default function ListingLayout({
  listing,
  isOwner,
  to,
  details,
  children,
}) {
  const status =
    listing.status.charAt(0) + listing.status.slice(1).toLowerCase();
  const ownerName = listing.owner?.name || "the seller";

  return (
    <article className={styles.card}>
      <img
        className={styles.media}
        src={listing.images[0]}
        alt={to ? "" : listing.title}
      />
      <div className={styles.body}>
        <h2 className={styles.title}>
          {to ? (
            <Link to={to} className={styles.cardLink}>
              {listing.title}
            </Link>
          ) : (
            listing.title
          )}
        </h2>
        <p className={styles.description}>{listing.description}</p>
        <p className={styles.status}>{status}</p>
        <p className={styles.owner}>
          {isOwner ? "It is Your List" : `It is ${ownerName}’s List`}
        </p>
        {details && <div className={styles.schedule}>{details}</div>}
        <div className={styles.actions}>{children}</div>
      </div>
    </article>
  );
}
