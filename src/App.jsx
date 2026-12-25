import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./components/header";
import { useAuth } from "./context/auth.context";

function App() {
  const { pathname } = useLocation();
  const { hasLoggedOut, clearLoggedOut } = useAuth();

  // back on the home page after a logout: the redirect is done
  useEffect(() => {
    if (hasLoggedOut && pathname === "/home") clearLoggedOut();
  }, [hasLoggedOut, pathname]);

  return (
    <>
      {/* hidden, not unmounted: the header loads the listings when it mounts */}
      <div hidden={pathname === "/search"}>
        <Header />
      </div>
      <main className="page">
        <Outlet />
      </main>

      {/* Outlet load home, about, searchListing, offerCarp, myListing    */}
    </>
  );
}

export default App;
