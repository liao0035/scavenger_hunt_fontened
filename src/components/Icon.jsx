// style
import styles from "./Icon.module.css";

/** Single color icon: the SVG gives the shape, CSS gives the color */
export default function Icon({ src }) {
  return (
    <span
      className={styles.icon}
      style={{ maskImage: `url("${src}")` }}
      aria-hidden="true"
    />
  );
}
