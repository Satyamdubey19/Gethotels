
const PriceDisplay = ({ price = null, className = "", priceClass = "pricing" }) => {
  if (!price) return null;
  const { symbol = "", amount = "", period = "" } = price;
  return (
    <div className={`amount ${className}`.trim()}>
      <span className={priceClass}>
        {symbol}{amount}
      </span>
      {period && <span className="price-period">/{period}</span>}
    </div>
  );
};

export default PriceDisplay;
