const AlertModal = ({ message, show }) => {
  if (!show) {
    return null;
  }

  return (
    <div className="alert-wrapper show">
      <div className="alert-modal">
        <i
          className="fa-solid fa-trash-can"
          style={{ fontSize: "36px", color: "var(--primary-color)" }}
        ></i>
        <p id="alert-message">{message}</p>
      </div>
    </div>
  );
};

export default AlertModal;
