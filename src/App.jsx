import { Outlet, useLocation } from "react-router-dom";
import Header from "./components/header";

function App() {
  const { pathname } = useLocation();

  return (
    <>
      {/* hidden, not unmounted: the header loads the listings when it mounts */}
      <div hidden={pathname === "/search"}>
        <Header />
      </div>
      <Outlet />

      {/* Outlet load home, about, searchListing, offerCarp, myListing    */}
    </>
  );
}

export default App;
