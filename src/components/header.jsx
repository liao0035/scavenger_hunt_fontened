import { useCallback, useEffect, useState } from "react";
import styles from "./header.module.css";

import { NavLink, useNavigate } from "react-router-dom";
// Context
import { useAuth } from "../context/auth.context";
import { useListing } from "../context/listing.provider.jsx";
// image
import logoOnly from "../assets/40x40.svg";
import logoDesktop from "../assets/64x64.svg";
import menuIcon from "../assets/menu.svg";
import searchIcon from "../assets/search.svg";
// loginBtn
import LoginBtn from "../components/loginbtn.jsx";
//  searchForm
import SearchForm from "../components/searchForm.jsx";
// full screen panels
import SideDrawer from "./SideDrawer.jsx";
import Icon from "./Icon.jsx";
import SearchPanelForm from "./SearchPanelForm.jsx";

/** Header component for entire website */
export default function Header() {
  const { isLogin } = useAuth();
  // which mobile panel is showing: "menu", "search" or null
  const [openPanel, setOpenPanel] = useState(null);

  const nav = useNavigate();
  const { fetchAllListing, updateQuery } = useListing();
  // changing the key empties the mobile search field
  const [searchKey, setSearchKey] = useState(0);

  const closePanel = useCallback(() => setOpenPanel(null), []);

  // logo click: back to a fresh home page, even when already on it
  function handleHomeClick() {
    closePanel();
    updateQuery("");
    fetchAllListing("");
    setSearchKey((key) => key + 1);
    window.scrollTo({ top: 0 });
  }

  // close the mobile panels when the window grows into the desktop layout
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 65rem)");
    function handleChange(ev) {
      if (ev.matches) closePanel();
    }
    desktop.addEventListener("change", handleChange);
    return () => desktop.removeEventListener("change", handleChange);
  }, [closePanel]);

  return (
    <header className={styles.nav}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <button
            type="button"
            className={`${styles.iconButton} ${styles.menuButton}`}
            onClick={() => setOpenPanel("menu")}
            aria-label="Open menu"
            aria-haspopup="dialog"
          >
            <Icon src={menuIcon} />
          </button>
          <NavLink
            className={styles.logoContainer}
            to="/"
            onClick={handleHomeClick}
          >
            <img className={styles.logo} src={logoDesktop} alt="" />
            <div className={styles.logoText}>
              <h1>ScavengerHunt</h1>
              <p>Used Item Marketplace</p>
            </div>
          </NavLink>
        </div>

        <div className={styles.mobileActions}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={() => setOpenPanel("search")}
            aria-label="Open search"
            aria-haspopup="dialog"
          >
            <Icon src={searchIcon} />
          </button>

          <LoginBtn className={`${styles.mobileLogin} ${styles.underline}`} />
        </div>

        <nav className={styles.navBar}>
          <ul className={styles.linkGroup}>
            <li className={styles.search}>
              <SearchForm />
            </li>

            {/* only shown after login */}
            {isLogin && (
              <>
                <li>
                  <NavLink
                    to="/mine"
                    className={`${styles.link} ${styles.underline}`}
                  >
                    Your Listings
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/offer"
                    className={`${styles.link} ${styles.underline}`}
                  >
                    Create Listing
                  </NavLink>
                </li>
              </>
            )}

            <li>
              <div className={styles.liGroup}>
                <LoginBtn className={`${styles.link} ${styles.underline}`} />
              </div>
            </li>
          </ul>
        </nav>
      </div>

      <SideDrawer
        isOpen={openPanel === "menu"}
        onClose={closePanel}
        label="Menu"
        compact
      >
        <nav className={styles.menu}>
          <NavLink
            className={styles.menuLogo}
            to="/"
            onClick={handleHomeClick}
            aria-label="Home"
          >
            <img src={logoOnly} alt="" />
          </NavLink>
          {isLogin && (
            <>
              <NavLink
                to="/mine"
                className={`${styles.menuLink} ${styles.underline}`}
                onClick={closePanel}
              >
                Your Listings
              </NavLink>
              <NavLink
                to="/offer"
                className={`${styles.menuLink} ${styles.underline}`}
                onClick={closePanel}
              >
                Create Listing
              </NavLink>
            </>
          )}
          <div onClick={closePanel}>
            <LoginBtn className={`${styles.menuLink} ${styles.underline}`} />
          </div>
        </nav>
      </SideDrawer>

      <SideDrawer
        isOpen={openPanel === "search"}
        onClose={closePanel}
        label="Search"
        side="right"
      >
        <SearchPanelForm
          key={searchKey}
          // go home behind the panel, so closing it reveals the results
          onSubmitStart={() => nav("/")}
          onSubmitted={closePanel}
        />
      </SideDrawer>
    </header>
  );
}
