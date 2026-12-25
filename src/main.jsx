import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./colorTokens.css";
import "./index.css";
import App from "./App.jsx";
// Provider
import { ListingProvider } from "./context/listing.provider.jsx";
import { AuthProvider } from "./context/auth.context.jsx";
// pages
import Home from "./page/home.jsx";
import Login from "./page/login.jsx";
import ListingId from "./page/listingid.jsx";
import Mine from "./page/mine.jsx";
import Offer from "./page/offer.jsx";
import NotFound from "./page/notfound.jsx";
import SearchPage from "./page/SearchPage.jsx";
// component
import ProtectedRoute from "./components/protectroute.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <ListingProvider>
        <BrowserRouter>
          <Routes>
            {/* path="/" this is the frame for entire project; like nav + footer */}
            <Route path="/" element={<App />}>
              {/* / => redirects to /home, the first page of the site */}
              <Route index element={<Navigate to="/home" replace />} />
              {/* /home => <App> + <Home />; public: guests can browse the list */}
              <Route path="home" element={<Home />} />
              {/* /login =>  <App> + <Login /> */}
              {/* public route, but ListingId shows a login modal for guests */}
              <Route path="listing/:id" element={<ListingId />} />
              <Route
                path="mine"
                element={
                  <ProtectedRoute>
                    <Mine />
                  </ProtectedRoute>
                }
              />
              <Route
                path="offer"
                element={
                  <ProtectedRoute>
                    <Offer />
                  </ProtectedRoute>
                }
              />
              {/* public route */}
              <Route path="login" element={<Login />} />
              <Route path="search" element={<SearchPage />} />

              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ListingProvider>
    </AuthProvider>
  </StrictMode>,
);
