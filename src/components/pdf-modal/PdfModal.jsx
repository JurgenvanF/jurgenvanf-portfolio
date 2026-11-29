import "./PdfModal.scss";
import useScrollLock from "../../hooks/useScrollLock";
import useEscapeKey from "../../hooks/useEscapeKey";

export default function PdfModal({ isOpen, onClose, pdfUrl }) {
  useScrollLock(isOpen);
  useEscapeKey(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <div className="pdf-modal" role="dialog" aria-modal="true" aria-label="PDF">
      <div className="pdf-modal__overlay" onClick={onClose}></div>
      <div className="pdf-modal__content">
        <button
          className="pdf-modal__close"
          onClick={onClose}
          aria-label="Sluiten"
        >
          ✕
        </button>
        <iframe className="pdf-modal__iframe" src={pdfUrl} title="PDF Viewer" />
      </div>
    </div>
  );
}
