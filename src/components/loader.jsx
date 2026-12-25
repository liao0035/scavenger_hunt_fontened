import styles from "./loader.module.css";
import { PacmanLoader } from "react-spinners";

/** Loader component */
export default function Loader() {
  return (
    <div className={styles.container}>
      <PacmanLoader color="var(--color-loader)" />
    </div>
  );
}
