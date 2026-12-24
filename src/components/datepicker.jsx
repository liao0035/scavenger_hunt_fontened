import { useState } from "react";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import styles from "./datepicker.module.css";

export default function BasicDatePicker({ value, onChange }) {
  // the calendar button is hidden (no icon in the field), so a click on the field opens the picker
  const [isOpen, setIsOpen] = useState(false);

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        label="Select Date"
        value={value}
        onChange={onChange}
        open={isOpen}
        onOpen={() => setIsOpen(true)}
        onClose={() => setIsOpen(false)}
        slotProps={{ textField: { onClick: () => setIsOpen(true) } }}
        className={styles.field}
      />
    </LocalizationProvider>
  );
}
