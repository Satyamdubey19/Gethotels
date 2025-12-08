const AlertModal = ({ isOpen, message, onConfirm, onCancel }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="alert-modal show">
      <div className="alert-modal-content">
        <div className="alert-image">
          <img
            src="https://placehold.co/80x80/FCA5A5/B91C1C?text=!!"
            alt="attention-icon"
          />
        </div>
        <div className="alert-para">
          <p>{message}</p>
        </div>
        <div className="alert-buttons">
          <button className="alert-btn-confirm" onClick={onConfirm}>
            Confirm
          </button>
          <button className="alert-btn-cancel" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlertModal;
