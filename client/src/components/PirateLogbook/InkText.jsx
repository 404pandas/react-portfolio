import { useEffect, useRef } from "react";
import gsap from "gsap";
import quillSrc from "../../assets/images/quill.webp";

// Rendered size of the quill (px). The nib sits at the image's bottom-left
// corner, so we line that corner up with the end of the typed text.
const QUILL_SIZE = 44;

export default function InkText({ text }) {
  const textRef = useRef();
  const caretRef = useRef();
  const quillRef = useRef();

  useEffect(() => {
    const el = textRef.current;
    const caret = caretRef.current;
    const quill = quillRef.current;

    // One text node we keep extending, followed by an invisible caret marker
    // whose position tells us where the last letter landed (works with
    // centered text and line wraps).
    const node = document.createTextNode("");
    el.replaceChildren(node, caret);

    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      node.data = text;
      gsap.set(quill, { autoAlpha: 0 });
      return undefined;
    }

    let i = 0;
    let timeoutId;
    let cancelled = false;

    const moveQuill = () => {
      gsap.set(quill, {
        x: caret.offsetLeft,
        y: caret.offsetTop + caret.offsetHeight - QUILL_SIZE,
      });
    };

    gsap.set(quill, { autoAlpha: 1, rotation: 0 });

    const type = () => {
      if (cancelled) return;
      if (i < text.length) {
        i++;
        node.data = text.slice(0, i);
        moveQuill();
        timeoutId = setTimeout(type, 15);
      } else {
        // Done writing: lift the quill off the page
        wiggle.kill();
        gsap.to(quill, { autoAlpha: 0, y: "-=12", rotation: -8, duration: 0.5 });
      }
    };

    // Little scribble while writing, pivoting on the nib
    const wiggle = gsap.to(quill, {
      rotation: 6,
      yoyo: true,
      repeat: -1,
      duration: 0.12,
      ease: "sine.inOut",
    });

    type();

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
      wiggle.kill();
      gsap.killTweensOf(quill);
    };
  }, [text]);

  return (
    <div className="ink-wrap">
      <p ref={textRef} className="ink-text">
        <span ref={caretRef} className="ink-caret" aria-hidden="true" />
      </p>

      <img
        ref={quillRef}
        src={quillSrc}
        className="quill"
        width={QUILL_SIZE}
        height={QUILL_SIZE}
        alt=""
        aria-hidden="true"
        decoding="async"
        draggable={false}
      />
    </div>
  );
}
