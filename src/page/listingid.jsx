import styles from "./listingid.module.css";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
// Context
import { useListing } from "../context/listing.provider.jsx";
import { useAuth } from "../context/auth.context.jsx";

// Components
import Loader from "../components/loader.jsx";
import ListingCard from "../components/listingcard.jsx";
import LoginModal from "../components/loginmodal.jsx";

export default function ListingId() {
  const { id } = useParams();
  const { isLogin, loading: authLoading } = useAuth();
  const { singleData, fetchListingById, loading, error } = useListing();

  useEffect(() => {
    if (id && isLogin) {
      fetchListingById(id);
    }
  }, [id, isLogin]);

  if (authLoading) {
    return <Loader />;
  }

  // guests must log in to view a listing
  if (!isLogin) {
    return <LoginModal />;
  }

  if (loading || !singleData) {
    return <Loader />;
  }

  if (error) {
    return <p>oops, something went wrong :{error.message}</p>;
  }

  return (
    <>
      <ul className={styles.cardList}>
        <li className={styles.cardItem}>
          <ListingCard listing={singleData} />
        </li>
      </ul>
    </>
  );
}
