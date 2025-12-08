
export const SaveAlert = ({ show, message, type }) => {
  return (
    <div id="save-alert" className={`save-alert ${type} ${show ? "show" : ""}`}>
      {message}
    </div>
  );
};

export const MapSoonAlert = ({ show }) => {
  return (
    <div id="map-soon" className={`map-soon ${show ? "show" : ""}`}>
      Map feature is coming soon!
    </div>
  );
};
