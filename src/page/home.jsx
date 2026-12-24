// context
import { useListing } from "../context/listing.provider";
// Components
import ListingCard from "../components/listingcard";
import styles from "./home.module.css";

export default function Home() {
  const { allData, hasSearch } = useListing();
  // the list can be stale after a pickup request: keep only what is still available
  const availableData = allData.filter(
    (item) => item.status === "AVAILABLE" && !item.declined,
  );
  return (
    <div className={styles.main}>
      {!hasSearch ? (
        <h2 className={styles.msg}>Search for Item</h2>
      ) : availableData.length === 0 ? (
        <h2 className={styles.msg}>No results found</h2>
      ) : (
        <ul className={styles.cardList}>
          {availableData.map((item) => (
            <li key={item._id} className={styles.cardItem}>
              <ListingCard key={item._id} listing={item} variant="summary" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
