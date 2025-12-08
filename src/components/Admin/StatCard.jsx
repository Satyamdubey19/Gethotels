
const typeIconClassMap = {
  total: "stat-card:nth-child(1) .stat-icon", 
  confirmed: "stat-card:nth-child(2) .stat-icon",
  cancelled: "stat-card:nth-child(3) .stat-icon",
};

const StatCard = ({ title, value, icon, type }) => {
  
  let iconClass = "stat-icon"; 

  return (
    <div className="stat-card">
      <div className={iconClass}>
        <i className={icon}></i>
      </div>
      <div className="stat-info">
        <h3 className="stat-title">{title}</h3>
        <p className="stat-value">{value}</p>
      </div>
    </div>
  );
};

export default StatCard;