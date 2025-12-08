
const RulesSection = ({ data }) => {
  if (!data || !data.rules) {
    return (
      <section className="dp-rules-section">
        <div className="dp-body dp-card">
          <h1 className="dp-section-title">Hotel Rules</h1>
          <p>Loading rules...</p>
        </div>
      </section>
    );
  }

  const rules = data.rules;

  return (
    <section className="dp-rules-section">
      <div className="dp-body dp-card">
        <h1 className="dp-section-title">Hotel Rules</h1>
        <ul
          className="dp-hotel-rules"
          id="hotel-rules-list"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 12,
          }}
        >
          {rules.map((rule, index) => (
            <li
              key={index}
              style={{ display: "flex", gap: 10, alignItems: "center" }}
            >
              <i className={rule.icon}></i>
              <p style={{ margin: 0 }}>{rule.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
export default RulesSection;
