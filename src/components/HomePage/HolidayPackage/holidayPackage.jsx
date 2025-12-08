// import '../../../style.css';
import { Link } from "react-router-dom";

const HolidayPackage = ({ holidayPackages }) => {
  const { heading, packages } = holidayPackages;
  console.log(packages);

  return (
    <section className="body-container">
      <h2 id="package-heading">{heading}</h2>
      <div className="package" id="package-container">
        {packages.map((pack) => (
          <div key={pack.id} id={pack.id} className="package-card">
            <Link to={`/tour/${pack.id}`}>
              <img src={pack.imgSrc} alt={pack.alt || pack.name} />
              <div className="package-info">
                <h4>{pack.name}</h4>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HolidayPackage;
