import { Link } from "react-router-dom";

const CheckboxGroup = ({ id, register, validationRules, error, isOptional = false }) => {
  const content = {
    terms: (
      <>
        I agree to the <Link to="/terms">Terms of Service</Link> and{" "}
        <Link to="/privacy">Privacy Policy</Link>
      </>
    ),
    deals: "Send me exclusive deals and travel inspiration",
  };

  return (
    <>
      <div className="checkbox-group">
        <input type="checkbox" id={id} {...register(id, validationRules)} />
        <label htmlFor={id}>{content[id]}</label>
      </div>
      {!isOptional && (
        <div className="error-message" style={{ textAlign: "left", paddingLeft: "1.75rem" }}>
          {error && <p>{error.message}</p>}
        </div>
      )}
    </>
  );
};

export default CheckboxGroup;