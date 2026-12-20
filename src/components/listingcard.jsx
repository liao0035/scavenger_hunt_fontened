import dayjs from "dayjs";
import { useState } from "react";
import "./listingcard.module.css";
import { Link, useParams } from "react-router-dom";
// Context
import { useAuth } from "../context/auth.context";
import { useListing } from "../context/listing.provider.jsx";
// Components
import StateBtn from "./statebtn";
import SuggestForm from "./suggestform";
import ListingLayout from "./ListingLayout";
import DeleteDialog from "./DeleteDialog";
// Assets
import addIcon from "../assets/add.svg";
import trashIcon from "../assets/trash.svg";

/** Component for a single listing card */
export default function ListingCard({ listing }) {
  console.log("Listing Object Data:", listing);
  const { user } = useAuth();
  const { deleteListing } = useListing();
  const { id } = useParams();
  const [isConfirming, setIsConfirming] = useState(false);
  const isOwner = Boolean(user && listing.owner?._id === user.id);
  const path = `/listing/${listing._id}`;

  const deleteButton = isOwner && (
    <button
      type="button"
      className="danger"
      onClick={() => setIsConfirming(true)}
    >
      Delete
      <img src={trashIcon} alt="" width="24" height="24" />
    </button>
  );

  const dialog = isOwner && (
    <DeleteDialog
      title={listing.title}
      isOpen={isConfirming}
      onCancel={() => setIsConfirming(false)}
      onConfirm={() => {
        setIsConfirming(false);
        deleteListing(listing);
      }}
    />
  );

  // no id in the URL: the card is part of a list
  if (!id) {
    return (
      <>
        <ListingLayout listing={listing} isOwner={isOwner} to={path}>
          {isOwner
            ? deleteButton
            : listing.status === "AVAILABLE" && (
                <Link to={path} className="want btn">
                  I want it
                  <img src={addIcon} alt="" width="24" height="24" />
                </Link>
              )}
        </ListingLayout>
        {dialog}
      </>
    );
  }

  return (
    <>
      <ListingLayout
        listing={listing}
        isOwner={isOwner}
        details={
          listing.status === "SCHEDULED" && (
            <>
              <p>
                <strong>Pick up Address:</strong> {listing.suggestion.address}
              </p>
              <p>
                <strong>Date:</strong>{" "}
                {dayjs(listing.suggestion.date).format("YYYY-MM-DD")}
              </p>
              <p>
                <strong>Time:</strong> {listing.suggestion.time}
              </p>
            </>
          )
        }
      >
        {listing.status === "INTERESTED" && isOwner ? (
          <SuggestForm listing={listing} />
        ) : (
          <StateBtn listing={listing} />
        )}
        {deleteButton}
      </ListingLayout>
      {dialog}
    </>
  );
}
