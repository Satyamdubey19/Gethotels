
function SaveAlert({ alert }) {
  const { show, message, type } = alert;
  
  return (
    <div
      id="save-alert"
      className={`save-alert ${type} ${show ? 'show' : ''}`}
    >
      {message}
    </div>
  );
}

export default SaveAlert;