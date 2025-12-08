import { useState } from "react"; 

const PasswordInputField = ({ register, error }) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const toggleVisibility = () => {
    setIsPasswordVisible((prev) => !prev);
  };

  return (
    <div className="form-group">
      <label htmlFor="password">Password</label>
      <div className="password-wrapper">
        <input
          type={isPasswordVisible ? "text" : "password"}
          id="password"
          placeholder="enter your password"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must be at least 8 characters long",
            },
          })}
        />
        <i
          className={isPasswordVisible ? "bx bx-show" : "bx bx-hide"}
          id="password-toggle-icon"
          onClick={toggleVisibility}
        ></i>
      </div>
      {error && <p className="error-message">{error.message}</p>}
    </div>
  );
};

export default PasswordInputField;