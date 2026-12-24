import { useId, useState } from "react";
import { useDialog } from "../util/useDialog";
import styles from "./PickupDialog.module.css";
import ButtonIcon from "./ButtonIcon";
import sendIcon from "../assets/send.svg";

const MAX_REASON_LENGTH = 255;

/**
 * "Reschedule": the buyer explains why the suggested pickup time does not work.
 * The reason is required (the API rejects an empty one).
 */
export default function RescheduleDialog({
  address,
  date,
  time,
  isOpen,
  onCancel,
  onSend,
}) {
  const dialogRef = useDialog(isOpen);
  const headingId = useId();
  const reasonId = useId();
  const [reason, setReason] = useState("");

  function handleSubmit(ev) {
    ev.preventDefault();
    const trimmed = reason.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setReason("");
  }

  return (
    <dialog
      ref={dialogRef}
      className={`modal modal--default ${styles.dialog} ${styles.reschedule}`}
      aria-labelledby={headingId}
      closedby="any"
      onClose={onCancel}
    >
      <form onSubmit={handleSubmit} className="modal__stack">
        <h2 id={headingId} className="modal__title">
          Reschedule
        </h2>
        <div className={styles.content}>
          <dl className={styles.details}>
            <div>
              <dt>Address: </dt>
              <dd>{address}</dd>
            </div>
            <div>
              <dt>Date: </dt>
              <dd>{date}</dd>
            </div>
            <div>
              <dt>Time: </dt>
              <dd>{time}</dd>
            </div>
          </dl>
          <label htmlFor={reasonId} className={styles.field}>
            Reason for reschedule*
            <textarea
              id={reasonId}
              className={styles.reason}
              value={reason}
              onChange={(ev) => setReason(ev.target.value)}
              maxLength="100"
              rows="4"
              placeholder="Explain why the suggested pickup time does not work for you"
              required
            />
          </label>
        </div>
        <div className="modal__actions">
          <button type="submit">
            Send
            <ButtonIcon src={sendIcon} />
          </button>
        </div>
      </form>
    </dialog>
  );
}
