import { useState } from "react"; 

const PasswordInput = ({ id, label, placeholder, register, validationRules, error }) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const toggleVisibility = () => {
    setIsPasswordVisible((prev) => !prev);
  };

  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <div className="input-wrapper password-wrapper">
        <input
          type={isPasswordVisible ? "text" : "password"}
          id={id}
          placeholder={placeholder}
          {...register(id, validationRules)}
        />
        <span className="eye-icon" onClick={toggleVisibility}>
          <i className={isPasswordVisible ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"}></i>
        </span>
      </div>
      <div className="error-message">{error && <p>{error.message}</p>}</div>
    </div>
  );
};

export default PasswordInput;