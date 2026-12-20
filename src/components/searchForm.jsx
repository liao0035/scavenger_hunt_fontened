import { useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./searchForm.module.css";
// Context
import { useListing } from "../context/listing.provider.jsx";
import { useAuth } from "../context/auth.context";
import Icon from "./Icon.jsx";
// icon
import searchIcon from "../assets/searchSmall.svg";

/** Header search field: goes to the search page */
export default function SearchForm() {
  const { fetchAllListing } = useListing();
  const { user } = useAuth();

  // load listings for everyone (guests included); refetch when login state changes
  useEffect(() => {
    fetchAllListing();
  }, [user]);

  return (
    <Link to="/search" className={styles.searchContainer}>
      <Icon src={searchIcon} />
      Search
    </Link>
  );
}
