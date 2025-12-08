// import "../../../style.css";

const Facts = ({ facts }) => {
  const { heading, factList } = facts;
  return (
    <section>
      <div className="did-you-know-container">
        <div className="facts-scroller">
          <div className="facts-content" id="facts-container">
            {factList.map((fact) => {
              return (
                <div className="fact-card">
                  <img src={fact.imgSrc} alt={fact.alt} />
                  <p className="fact-description">{fact.description}.</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
export default Facts;