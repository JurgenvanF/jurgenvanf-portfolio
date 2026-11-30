import "./PdfModal.scss";
import { useEffect, useRef } from "react";
import { ExternalLink, FileText, X } from "lucide-react";
import useScrollLock from "../../hooks/useScrollLock";
import useEscapeKey from "../../hooks/useEscapeKey";

export default function PdfModal({ isOpen, onClose, pdfUrl, title = "Document" }) {
  const closeButtonRef = useRef(null);

  useScrollLock(isOpen);
  useEscapeKey(isOpen, onClose);

  // Move focus into the dialog when it opens
  useEffect(() => {
    if (isOpen) closeButtonRef.current?.focus();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="pdf-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
    >
      <div className="pdf-modal__overlay" onClick={onClose}></div>
      <div className="pdf-modal__content">
        <div className="pdf-modal__bar">
          <FileText size={20} aria-hidden="true" />
          <h2 id="pdf-modal-title" className="pdf-modal__title">
            {title}
          </h2>
          <a
            className="pdf-modal__open"
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink size={16} aria-hidden="true" />
            <span>Open in nieuw tabblad</span>
          </a>
          <button
            ref={closeButtonRef}
            type="button"
            className="pdf-modal__close"
            onClick={onClose}
            aria-label="Sluiten"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <iframe className="pdf-modal__iframe" src={pdfUrl} title="PDF Viewer" />
      </div>
    </div>
  );
}
