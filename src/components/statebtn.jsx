import { useState } from "react";
import styles from "./statebtn.module.css";
// Context
import { useAuth } from "../context/auth.context";
import { useListing } from "../context/listing.provider.jsx";
// Components
import ConfirmDialog from "./ConfirmDialog";
import RescheduleDialog from "./RescheduleDialog";
// Util
import { formatPickupDate, getBuyerId } from "../util/listingStatus";
// Assets
import bellRingIcon from "../assets/bellRing.svg";
import rewindIcon from "../assets/rewind.svg";
import calendarIcon from "../assets/calendar.svg";
import completeIcon from "../assets/complete.svg";
import ButtonIcon from "./ButtonIcon";

/** Component that handles the buyer/seller flow (as buttons)
 * `onSchedule` is called when the seller presses Schedule (the form then opens)
 * this is put inside our listing card when we are in the listing details
 *
 * Which buttons show up depends on two things: the status of the listing,
 * then the role of the viewer (owner = seller, buyer, or anybody else).
 */
export default function StateBtn({ listing, onSchedule }) {
  const { user } = useAuth();
  const { sendPostData } = useListing();
  // which dialog is open: "decline", "reschedule" or null
  const [openDialog, setOpenDialog] = useState(null);

  const status = listing.status;
  const isOwner = Boolean(user && listing.owner?._id === user.id);
  const isBuyer = Boolean(
    user && !listing.declined && getBuyerId(listing) === user.id,
  );
  const suggestion = listing.suggestion;

  function send(action, formData = null) {
    return sendPostData(listing._id, formData, action);
  }

  function handleDecline() {
    setOpenDialog(null);
    send("DECLINE");
  }

  function handleReschedule(reason) {
    setOpenDialog(null);
    const formData = new FormData();
    formData.append("reason", reason);
    send("RESCHEDULE", formData);
  }

  // the seller answers a request: Decline, or Schedule (opens the suggestion form)
  const sellerReplyButtons = (
    <div className={styles.btnGroup}>
      <button
        type="button"
        className="btn--danger"
        onClick={() => setOpenDialog("decline")}
      >
        Decline
      </button>
      <button type="button" onClick={onSchedule}>
        Schedule
        <ButtonIcon src={calendarIcon} />
      </button>
    </div>
  );

  function renderButtons() {
    // a declined user or a stranger to a deal in progress can only look
    if (listing.declined || (!isOwner && !isBuyer && status !== "AVAILABLE")) {
      return (
        <button type="button" disabled>
          Pickup Request
          <ButtonIcon src={bellRingIcon} />
        </button>
      );
    }

    switch (status) {
      case "AVAILABLE":
        return isOwner ? null : (
          <button type="button" onClick={() => send("INTERESTED")}>
            Pickup Request
            <ButtonIcon src={bellRingIcon} />
          </button>
        );
      case "INTERESTED":
        return isOwner ? (
          sellerReplyButtons
        ) : (
          <button type="button" onClick={() => send("RESET")}>
            Cancel Request
            <ButtonIcon src={rewindIcon} />
          </button>
        );
      case "SCHEDULED":
        return isOwner ? (
          <button type="button" disabled>
            Scheduled
            <ButtonIcon src={calendarIcon} />
          </button>
        ) : (
          <div className={styles.btnGroup}>
            <button
              type="button"
              className="btn--secondary"
              onClick={() => setOpenDialog("reschedule")}
            >
              Reschedule
            </button>
            <button type="button" onClick={() => send("AGREE")}>
              Accept
              <ButtonIcon src={completeIcon} />
            </button>
          </div>
        );
      case "RESCHEDULED":
        return isOwner ? (
          sellerReplyButtons
        ) : (
          <button type="button" disabled>
            Request Sent
            <ButtonIcon src={bellRingIcon} />
          </button>
        );
      case "AGREED":
        return isOwner ? (
          <button type="button" onClick={() => send("FLUSH")}>
            Complete
          </button>
        ) : null;
      default:
        return null;
    }
  }

  return (
    <>
      {renderButtons()}
      {isOwner && (
        <ConfirmDialog
          accent="Decline"
          title={
            status === "RESCHEDULED" ? "this reschedule?" : "this request?"
          }
          text={
            status === "RESCHEDULED"
              ? "The buyer will no longer be part of this pickup. Your listing will become available to others again."
              : "The buyer will no longer be able to request this item. Your listing will become available to others again."
          }
          confirmLabel="Decline"
          isOpen={openDialog === "decline"}
          onCancel={() => setOpenDialog(null)}
          onConfirm={handleDecline}
        />
      )}
      {isBuyer && suggestion && (
        <RescheduleDialog
          address={suggestion.address}
          date={formatPickupDate(suggestion.date)}
          time={suggestion.time}
          isOpen={openDialog === "reschedule"}
          onCancel={() => setOpenDialog(null)}
          onSend={handleReschedule}
        />
      )}
    </>
  );
}
