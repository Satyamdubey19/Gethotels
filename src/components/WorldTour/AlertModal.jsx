import styles from "./worldTour.module.css";

const AlertModal = ({ show, onClose, title, message, type }) => {
  if (!show) {
    return null;
  }

  const iconClasses = {
    success: "fa-solid fa-circle-check",
    error: "fa-solid fa-circle-xmark",
    info: "fa-solid fa-circle-info",
  };

  const iconClass = iconClasses[type] || iconClasses.info;

  return (
    <div className={styles.modalActive}>
      <div className={`${styles.alertModalStyle} ${styles[type]}`}>
        <div
          className={`${styles.alertModalIcon} ${styles[type]} ${iconClass}`}
        ></div>
        <h3 className={styles.alertModalTitle}>{title}</h3>
        <p className={styles.alertModalMessage}>{message}</p>
        <button className={styles.alertModalBtn} onClick={onClose}>
          OK
        </button>
      </div>
    </div>
  );
};

export default AlertModal;
