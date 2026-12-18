import { useEffect } from "react";
import { AlertIcon } from "./Icons.jsx";

// A simple pop-up that asks "Are you sure?" before deleting.
function ConfirmModal({ title, message, confirmText, onConfirm, onCancel }) {
  // Close the pop-up when the Escape key is pressed
  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") onCancel();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onCancel]);

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <span className="modal-icon">
          <AlertIcon size={24} />
        </span>
        <h3 id="modal-title">{title}</h3>
        <p>{message}</p>
        <div className="modal-buttons">
          <button className="btn btn-outline" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn btn-red" onClick={onConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
