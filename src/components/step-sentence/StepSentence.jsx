import "./StepSentence.scss";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const CARD_MAX_WIDTH = 352;

// The whole approach as one sentence. The parts with a "step" number are
// marked, and a tap on one opens a small card under the word with what I do and
// what it brings. The arrows in the card go to the previous or next step. The
// card floats over the page, so nothing moves.
export default function StepSentence({ parts, steps }) {
  const wrapRef = useRef(null);
  const cardRef = useRef(null);
  const markRefs = useRef({});
  const cardId = useId();
  const [open, setOpen] = useState(null); // { step, top, left }

  const close = useCallback(() => setOpen(null), []);

  // Where the card goes: under the line of the marked word that was hit. A
  // marked phrase can run over two lines; without a pointer (arrows, keyboard)
  // the first line is used.
  const place = useCallback((step, pointerY) => {
    const element = markRefs.current[step];
    const wrap = wrapRef.current.getBoundingClientRect();
    const rects = [...element.getClientRects()];
    const anchor =
      (pointerY !== undefined &&
        rects.find((r) => pointerY >= r.top && pointerY <= r.bottom)) ||
      rects[0] ||
      element.getBoundingClientRect();

    const cardWidth = Math.min(CARD_MAX_WIDTH, wrap.width);
    const left = Math.min(
      Math.max(anchor.left - wrap.left, 0),
      wrap.width - cardWidth,
    );

    setOpen({ step, top: anchor.bottom - wrap.top + 10, left });
  }, []);

  const toggle = (event, step) => {
    if (open?.step === step) close();
    else place(step, event.clientY || undefined);
  };

  const go = useCallback(
    (step) => {
      if (step >= 1 && step <= steps.length) place(step);
    },
    [place, steps.length],
  );

  // Make sure the whole card can be seen, also on a small screen
  useEffect(() => {
    if (open) {
      cardRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [open]);

  // Close on a press outside, on Escape and when the window changes size; the
  // left and right arrow keys change the step while the card is open
  useEffect(() => {
    if (!open) return undefined;

    // A click, not a press: on a phone a swipe to scroll the page is not a
    // click, so the card stays open and scrolls along with the page
    const onClick = (event) => {
      if (
        !cardRef.current?.contains(event.target) &&
        !event.target.closest?.(".step-sentence__mark")
      ) {
        close();
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") close();
      else if (event.key === "ArrowRight") go(open.step + 1);
      else if (event.key === "ArrowLeft") go(open.step - 1);
    };
    // Only a change of width moves the words. The height changes all the time
    // on a phone (the address bar slides away while scrolling).
    const startWidth = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth !== startWidth) close();
    };

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close, go]);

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
              ref={(element) => {
                markRefs.current[part.step] = element;
              }}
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

          {/* The key restarts the fade when the step changes */}
          <div key={open.step} className="step-sentence__content">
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

          <div className="step-sentence__nav">
            <span className="step-sentence__dots" aria-hidden="true">
              {steps.map((step, index) => (
                <span
                  key={step.title}
                  className={`step-sentence__dot ${index + 1 === open.step ? "step-sentence__dot--active" : ""}`}
                />
              ))}
            </span>
            <span className="step-sentence__arrows">
              <button
                type="button"
                className="step-sentence__arrow"
                onClick={() => go(open.step - 1)}
                disabled={open.step === 1}
                aria-label="Vorige stap"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="step-sentence__arrow"
                onClick={() => go(open.step + 1)}
                disabled={open.step === steps.length}
                aria-label="Volgende stap"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
