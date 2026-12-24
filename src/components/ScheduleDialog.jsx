import { useId } from "react";
import { useDialog } from "../util/useDialog";
import styles from "./PickupDialog.module.css";

/**
 * "Pickup Schedule": the seller double-checks address, date and time
 * before the suggestion is sent to the buyer.
 */
export default function ScheduleDialog({
  address,
  date,
  time,
  isOpen,
  onEdit,
  onConfirm,
}) {
  const dialogRef = useDialog(isOpen);
  const headingId = useId();

  return (
    <dialog
      ref={dialogRef}
      className={`modal modal--default ${styles.dialog}`}
      aria-labelledby={headingId}
      closedby="any"
      onClose={onEdit}
    >
      <h2 id={headingId} className="modal__title">
        Pickup Schedule
      </h2>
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
      <div className="modal__actions">
        <button type="button" className="btn--outline" onClick={onEdit}>
          Edit
        </button>
        <button type="button" onClick={onConfirm}>
          Confirm
        </button>
      </div>
    </dialog>
  );
}
