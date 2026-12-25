import styles from "./listingid.module.css";
import { Navigate, useParams } from "react-router-dom";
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
  const { isLogin, hasLoggedOut, loading: authLoading } = useAuth();
  const { singleData, fetchListingById, loading, error } = useListing();

  useEffect(() => {
    if (id && isLogin) {
      fetchListingById(id);
    }
  }, [id, isLogin]);

  if (authLoading) {
    return <Loader />;
  }

  // guests must log in to view a listing; right after a logout go home instead
  if (!isLogin) {
    return hasLoggedOut ? <Navigate to="/home" replace /> : <LoginModal />;
  }

  // a deleted (or never existing) listing answers 404
  if (error?.status === 404) {
    return <p className={styles.msg}>This List is gone.</p>;
  }

  if (error) {
    return <p>oops, something went wrong :{error.message}</p>;
  }

  if (loading || !singleData) {
    return <Loader />;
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
