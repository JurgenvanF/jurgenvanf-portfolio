import { useId } from "react";
import { ChevronDown } from "lucide-react";
import "./Accordion.scss";

export default function Accordion({ sectionTitle, isOpen, onToggle, children }) {
  const contentId = useId();

  return (
    <div className={`accordion__item ${isOpen ? "accordion__item--open" : ""}`}>
      <button
        type="button"
        className="accordion__header"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={contentId}
      >
        <span className="accordion__header-title">{sectionTitle}</span>
        <span className="accordion__header-icon" aria-hidden="true">
          <ChevronDown size={20} />
        </span>
      </button>

      {/* "inert" keeps links in a collapsed panel out of the tab order */}
      <div id={contentId} className="accordion__content" inert={!isOpen}>
        {children}
      </div>
    </div>
  );
}
