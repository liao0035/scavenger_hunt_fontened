import { useState } from "react";
import "./listingcard.module.css";
import { Link, useNavigate, useParams } from "react-router-dom";
// Context
import { useAuth } from "../context/auth.context";
import { useListing } from "../context/listing.provider.jsx";
// Components
import StateBtn from "./statebtn";
import SuggestForm from "./suggestform";
import ListingLayout from "./ListingLayout";
import ConfirmDialog from "./ConfirmDialog";
// Util
import {
  formatPickupDate,
  getBuyerId,
  getStatusLabel,
} from "../util/listingStatus";
// Assets
import add from "../assets/add.svg";
import trashIcon from "../assets/trash.svg";
import ButtonIcon from "./ButtonIcon";

// statuses in which the pickup schedule is worth showing
const SCHEDULE_STATUSES = ["SCHEDULED", "RESCHEDULED", "AGREED", "FLUSHED"];

/** Component for a single listing card; `variant="summary"` is the home page card */
export default function ListingCard({ listing, variant }) {
  const { user } = useAuth();
  const { deleteListing, fetchListingById } = useListing();
  const { id } = useParams();
  const nav = useNavigate();
  const [isConfirming, setIsConfirming] = useState(false);
  const isOwner = Boolean(user && listing.owner?._id === user.id);
  const path = `/listing/${listing._id}`;
  const statusText = getStatusLabel(listing, user?.id);
  const suggestion = listing.suggestion;
  // who owns the list is only told to a visitor who opened an available listing
  // (a visitor who was declined gets the note below instead)
  const showOwner =
    Boolean(id) && !isOwner && !listing.declined && listing.status === "AVAILABLE";

  // who is waiting for whom (wording from the Figma cards)
  const isBuyer = Boolean(
    user && !listing.declined && getBuyerId(listing) === user.id,
  );
  let note = null;
  if (isOwner && ["INTERESTED", "RESCHEDULED"].includes(listing.status)) {
    note = `${listing.buyer?.name || "The buyer"} is waiting for your respond`;
  } else if (isOwner && listing.status === "SCHEDULED") {
    note = `You’re waiting for ${listing.buyer?.name || "the buyer"} accept pickup time.`;
  } else if (isBuyer && listing.status === "INTERESTED") {
    note = `You’re waiting ${listing.owner?.name || "the seller"} for scheduling pickup`;
  } else if (listing.declined) {
    note = `${listing.owner?.name || "The seller"} declines your pickup request`;
  }

  // statuses whose buttons (and note) are also shown on the cards of a list
  const showsActionsInList =
    listing.declined ||
    (listing.status === "INTERESTED" && (isOwner || isBuyer)) ||
    (listing.status === "SCHEDULED" && (isOwner || isBuyer));

  // only a listing nobody has asked for yet can be deleted
  const canDelete = isOwner && listing.status === "AVAILABLE";

  const deleteButton = canDelete && (
    <button
      type="button"
      className="btn--danger"
      onClick={() => setIsConfirming(true)}
    >
      Delete
      <ButtonIcon src={trashIcon} />
    </button>
  );

  const dialog = canDelete && (
    <ConfirmDialog
      accent="Delete"
      title={`"${listing.title}"?`}
      text="This action cannot be undone. This listing will be permanently removed from Scavenger Hunt."
      confirmLabel="Delete"
      isOpen={isConfirming}
      onCancel={() => setIsConfirming(false)}
      onConfirm={() => {
        setIsConfirming(false);
        // on the detail page, load it again so the "gone" message shows
        deleteListing(listing)?.then(() => {
          if (id) fetchListingById(id);
        });
      }}
    />
  );

  // pickup schedule: only for the two people in the deal
  const showSchedule =
    suggestion?.address &&
    SCHEDULE_STATUSES.includes(listing.status) &&
    !listing.declined &&
    (isOwner || listing.buyer);

  const details = showSchedule && (
    <>
      <p>Address: {suggestion.address}</p>
      <p>Date: {formatPickupDate(suggestion.date)}</p>
      <p>Time: {suggestion.time}</p>
      {isOwner &&
        listing.status === "RESCHEDULED" &&
        listing.rescheduleReason && <p>Reason: {listing.rescheduleReason}</p>}
    </>
  );

  // buttons of a card in a list (the home page and "my listings")
  const listActions = showsActionsInList ? (
    // answer the request right from the list; Schedule opens the form on the detail page
    <StateBtn
      listing={listing}
      onSchedule={() => nav(path, { state: { openSchedule: true } })}
    />
  ) : isOwner ? (
    deleteButton
  ) : (
    listing.status === "AVAILABLE" &&
    !listing.declined && (
      <Link to={path} className="want btn">
        I want it
        <ButtonIcon src={add} />
      </Link>
    )
  );

  // home page: no status text, note or schedule; the whole card is a link
  if (variant === "summary") {
    return (
      <>
        <ListingLayout listing={listing} to={path} isSummary>
          {listActions}
        </ListingLayout>
        {dialog}
      </>
    );
  }

  // no id in the URL: the card is part of a list
  if (!id) {
    return (
      <>
        <ListingLayout
          listing={listing}
          statusText={statusText}
          note={showsActionsInList ? note : null}
          details={listing.status === "SCHEDULED" && isBuyer && details}
          to={path}
        >
          {listActions}
        </ListingLayout>
        {dialog}
      </>
    );
  }

  const canSchedule =
    isOwner && ["INTERESTED", "RESCHEDULED"].includes(listing.status);

  return (
    <>
      <ListingLayout
        listing={listing}
        showOwner={showOwner}
        statusText={statusText}
        note={note}
        details={details}
        isCollapsible={listing.status === "FLUSHED"}
      >
        {canSchedule ? (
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
