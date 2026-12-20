import { NavLink, useNavigate } from "react-router";
// Context
import { useAuth } from "../context/auth.context";
// style
import styles from "./loginbtn.module.css";

/** Login/logout button component */
export default function LoginBtn({ className }) {
  const { isLogin, logout } = useAuth();
  const nav = useNavigate();

  const BASE_URL = import.meta.env.DEV
    ? "http://localhost:4000"
    : "https://scavenger-hunt-backend-r6iw.onrender.com"; //Remi's backend

  console.log("BASE_URL", BASE_URL);

  // Always return to /login after Google auth: that page reads ?token=, stores it, then goes home.
  // (Using the current page URL broke login now that the Login button also lives in the header.)
  const redirectUrl = encodeURIComponent(`${window.location.origin}/login`);
  const backendLoginUrl = `${BASE_URL}/auth/google?redirect_url=${redirectUrl}`;

  const handleLogout = () => {
    logout(); //logs the user out
    nav("/"); //navigates to homepage
  };

  const handleLogIn = () => {
    window.location.href = backendLoginUrl;
  };

  return (
    <>
      <NavLink
        className={`${className} ${styles.googleLoginGroup}`}
        onClick={isLogin ? handleLogout : handleLogIn}
      >
        {isLogin ? "Logout" : "Login"}
      </NavLink>
    </>
  );
}
