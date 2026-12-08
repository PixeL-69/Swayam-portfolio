
import { useEffect, useRef } from "react";
import "./CustomCursor.css";

function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    if (!cursor) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    if (!finePointer.matches) return;

    document.body.classList.add("custom-cursor-enabled");

    const moveCursor = (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
      cursor.classList.add("is-visible");
    };

    const handleHover = (e) => {
      const target = e.target;

      if (
        target instanceof Element &&
        target.closest("a, button, input, textarea, select, [role='button']")
      ) {
        cursor.classList.add("is-hovering");
      } else {
        cursor.classList.remove("is-hovering");
      }
    };

    const hideCursor = () => {
      cursor.classList.remove("is-visible");
    };

    const showCursor = () => {
      cursor.classList.add("is-visible");
    };

    window.addEventListener("pointermove", moveCursor);
    window.addEventListener("pointerover", handleHover);
    window.addEventListener("pointerout", (e) => {
      if (!e.relatedTarget) hideCursor();
    });
    window.addEventListener("pointerleave", hideCursor);
    window.addEventListener("pointerenter", showCursor);

    return () => {
      window.removeEventListener("pointermove", moveCursor);
      window.removeEventListener("pointerover", handleHover);
      window.removeEventListener("pointerleave", hideCursor);
      window.removeEventListener("pointerenter", showCursor);
      document.body.classList.remove("custom-cursor-enabled");
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="custom-cursor"
      aria-hidden="true"
    />
  );
}

export default CustomCursor;
