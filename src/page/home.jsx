// context
import { useListing } from "../context/listing.provider";
// Components
import ListingCard from "../components/listingcard";
import Loader from "../components/loader";
import RevealList from "../components/RevealList";
import styles from "./home.module.css";

export default function Home() {
  const { allData, hasSearch, loading, error } = useListing();
  // the list can be stale after a pickup request: keep only what is still available
  const availableData = allData.filter(
    (item) => item.status === "AVAILABLE" && !item.declined,
  );
  return (
    <div className={styles.main}>
      {loading || (!hasSearch && !error) ? (
        // first visit, or the logo was clicked: wait for the fresh list
        <Loader />
      ) : !hasSearch ? (
        <h2 className={styles.msg}>Could not load the listings</h2>
      ) : availableData.length === 0 ? (
        <h2 className={styles.msg}>No results found</h2>
      ) : (
        <RevealList className="card-grid">
          {availableData.map((item) => (
            <li key={item._id} className="card-grid__item">
              <ListingCard key={item._id} listing={item} variant="summary" />
            </li>
          ))}
        </RevealList>
      )}
    </div>
  );
}
