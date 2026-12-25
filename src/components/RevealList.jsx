import { useEffect, useRef, useState } from "react";

/**
 * A `<ul>` that gets `data-revealed` the first time it scrolls into view.
 * The entrance is styled in index.css (`.card-grid:not([data-revealed])`); it only
 * fires once per mount, so refetching the list later does not replay it.
 */
export default function RevealList({ className, children }) {
  const listRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsRevealed(true);
        observer.disconnect();
      },
      // start a little before the group is fully inside the viewport
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(list);

    return () => observer.disconnect();
  }, []);

  return (
    <ul
      ref={listRef}
      className={className}
      data-revealed={isRevealed || undefined}
    >
      {children}
    </ul>
  );
}
