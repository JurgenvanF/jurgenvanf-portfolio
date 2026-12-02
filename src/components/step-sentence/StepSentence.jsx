import "./StepSentence.scss";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";

// The whole approach as one sentence. The parts with a "step" number are
// marked, and a tap on one opens a small card under the word with what I do and
// what it brings. The card floats over the page, so nothing moves.
export default function StepSentence({ parts, steps }) {
  const wrapRef = useRef(null);
  const cardRef = useRef(null);
  const cardId = useId();
  const [open, setOpen] = useState(null); // { step, top, left }

  const close = useCallback(() => setOpen(null), []);

  const toggle = (event, step) => {
    if (open?.step === step) {
      close();
      return;
    }

    const wrap = wrapRef.current.getBoundingClientRect();
    // A marked phrase can run over two lines: anchor to the line that was hit
    const rects = [...event.currentTarget.getClientRects()];
    const hit =
      rects.find((r) => event.clientY >= r.top && event.clientY <= r.bottom) ??
      rects[0];
    // Keyboard presses have no pointer position: use the first line then
    const anchor = hit ?? event.currentTarget.getBoundingClientRect();

    const cardWidth = Math.min(352, wrap.width);
    const left = Math.min(
      Math.max(anchor.left - wrap.left, 0),
      wrap.width - cardWidth,
    );

    setOpen({ step, top: anchor.bottom - wrap.top + 10, left });
  };

  // Make sure the whole card can be seen, also on a small screen
  useEffect(() => {
    if (open) {
      cardRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [open]);

  // Close on a press outside, on Escape and when the window changes size
  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event) => {
      if (
        !cardRef.current?.contains(event.target) &&
        !event.target.closest?.(".step-sentence__mark")
      ) {
        close();
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", close);
    };
  }, [open, close]);

  const current = open ? steps[open.step - 1] : null;

  return (
    <div className="step-sentence" ref={wrapRef}>
      <p className="step-sentence__text">
        {parts.map((part, index) =>
          typeof part === "string" ? (
            part
          ) : (
            <button
              key={index}
              type="button"
              className={`step-sentence__mark ${open?.step === part.step ? "step-sentence__mark--open" : ""}`}
              aria-expanded={open?.step === part.step}
              aria-controls={cardId}
              onClick={(event) => toggle(event, part.step)}
            >
              {part.words}
              <sup className="step-sentence__number" aria-hidden="true">
                {part.step}
              </sup>
            </button>
          ),
        )}
      </p>

      {current && (
        <div
          ref={cardRef}
          id={cardId}
          role="dialog"
          aria-label={current.title}
          className="step-sentence__card"
          style={{ top: open.top, left: open.left }}
        >
          <button
            type="button"
            className="step-sentence__close"
            onClick={close}
            aria-label="Sluit"
          >
            <X size={16} aria-hidden="true" />
          </button>
          <p className="step-sentence__kicker">
            Stap {open.step} van {steps.length}
          </p>
          <h3 className="step-sentence__title">{current.title}</h3>
          <p className="step-sentence__body">{current.text}</p>
          <p className="step-sentence__result">
            <span>Wat het oplevert</span>
            {current.example}
          </p>
        </div>
      )}
    </div>
  );
}
