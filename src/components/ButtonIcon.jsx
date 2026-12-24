/** Single color icon inside a button: the SVG gives the shape, the button text gives the color */
export default function ButtonIcon({ src }) {
  return (
    <span
      className="btn-icon"
      style={{ maskImage: `url("${src}")` }}
      aria-hidden="true"
    />
  );
}
