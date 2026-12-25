import styles from "./mine.module.css";
import { Fragment, useEffect } from "react";
// provider
import { useAuth } from "../context/auth.context";
import { useListing } from "../context/listing.provider";

// component
import ListingCard from "../components/listingcard";
import { getGroupLabel, sortGroups } from "../util/listingStatus";
import Loader from "../components/loader";
import RevealList from "../components/RevealList";

export default function Mine() {
  const { loading, fetchMineListing, myListingList } = useListing();
  const { user, token } = useAuth();

  useEffect(() => {
    fetchMineListing();
  }, [token]);

  return (
    <>
      <section>
        <h2 className={styles.h2}>Your Listings</h2>
        {loading && <Loader />}
        {!loading && Object.entries(myListingList).length === 0 && (
          <h3 className={styles.msg}>You have no listing!</h3>
        )}

        {sortGroups(Object.entries(myListingList)).map(([groupKey, listings]) => (
          <Fragment key={groupKey}>
            <h3 className={styles.statusGroup}>{getGroupLabel(groupKey)}</h3>
            <RevealList className={`card-grid ${styles.cardList}`}>
              {listings.map((listing) => (
                <li
                  key={listing._id}
                  className={`card-grid__item ${styles.cardItem}`}
                >
                  <ListingCard listing={listing} />
                </li>
              ))}
            </RevealList>
          </Fragment>
        ))}
      </section>
    </>
  );
}
