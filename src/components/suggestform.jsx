import styles from "./suggestform.module.css";
import { useState } from "react";
import { useLocation, useParams } from "react-router-dom";
// Context
import { useListing } from "../context/listing.provider";
// Components
import BasicDatePicker from "../components/datepicker";
import dayjs from "dayjs";
import StateBtn from "./statebtn";
import ScheduleDialog from "./ScheduleDialog";
import ButtonIcon from "./ButtonIcon";
import sendIcon from "../assets/send.svg";
// Util
import { formatPickupDate } from "../util/listingStatus";

/** Form that sets a seller's suggestion to pickup an item
 * sets address, date, time; the "Pickup Schedule" dialog asks for a last check
 * before the suggestion is sent
 */
export default function SuggestForm({ listing }) {
  const { id } = useParams();
  const { state } = useLocation();
  const { sendPostData } = useListing();

  const [address, setAddress] = useState("");
  const [date, setDate] = useState(null);
  const [time, setTime] = useState("");
  // closed: Decline / Schedule buttons; open: the form with a Send button
  const [isFormOpen, setIsFormOpen] = useState(Boolean(state?.openSchedule));
  const [isConfirming, setIsConfirming] = useState(false);

  function handleSubmit(ev) {
    ev.preventDefault();

    if (!address || address.trim().length < 3) {
      alert("You need to provide Address");
    } else if (!date || !date.isValid()) {
      alert("You need to pick a date");
    } else if (!time) {
      alert("You need to select time");
    } else {
      setIsConfirming(true);
    }
  }

  function handleConfirm() {
    const formData = new FormData();
    formData.append("address", address);
    formData.append("date", date.toISOString());
    formData.append("time", time);

    setIsConfirming(false);
    sendPostData(id, formData, "SUGGEST");
  }

  /* the clock icon is hidden, so a click on the field opens the browser's time picker */
  function openTimePicker(ev) {
    try {
      ev.currentTarget.showPicker();
    } catch {
      // some browsers refuse or have no picker: the time can still be typed
    }
  }

  if (!isFormOpen) {
    return <StateBtn listing={listing} onSchedule={() => setIsFormOpen(true)} />;
  }

  return (
    <>
      <form onSubmit={handleSubmit} id="suggestionForm" className={styles.form}>
        <label htmlFor="address">
          Address
          <input
            type="text"
            id="address"
            name="address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className={styles.input}
            required
          />
        </label>

        <label htmlFor="date">
          Date
          <BasicDatePicker
            value={date}
            onChange={(newDate) => {
              setDate(dayjs(newDate));
            }}
            required
          />
        </label>

        <label htmlFor="time">
          Time
          <input
            type="time"
            id="time"
            name="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            onClick={openTimePicker}
            className={styles.input}
            required
          />
        </label>

        <button type="submit" className={styles.submit}>
          Send
          <ButtonIcon src={sendIcon} />
        </button>
      </form>

      <ScheduleDialog
        address={address.trim()}
        date={date ? formatPickupDate(date) : ""}
        time={time}
        isOpen={isConfirming}
        onEdit={() => setIsConfirming(false)}
        onConfirm={handleConfirm}
      />
    </>
  );
}
