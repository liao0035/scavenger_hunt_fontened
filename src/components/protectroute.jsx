import { Navigate } from "react-router-dom";
// Context
import { useAuth } from "../context/auth.context";
// Components
import Loader from "./loader";

export default function ProtectedRoute({ children }) {
  const { isLogin, hasLoggedOut, loading } = useAuth();

  if (loading) {
    return <Loader />;
  }
  if (!isLogin) {
    // after a logout the user goes home, otherwise to the login page
    return <Navigate to={hasLoggedOut ? "/home" : "/login"} replace />;
    // with replace the user cannot use go back <
  }
  return children;
}
