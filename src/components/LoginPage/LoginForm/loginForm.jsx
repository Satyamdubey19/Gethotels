import AuthToggle from "./../Auth/authPage";
import InputField from "./../InputField/inputField";
import PasswordInputField from "./../PaswrdInput/passWordInput";
import SocialLogin from "./../SocialLogin/socialLogin";
import FormFooter from "./../FormFooter/formFooter";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../../api/loginapi";
import { getCurrentUser } from "../../../api/profileapi";

const LoginForm = () => {
  const [authMethod, setAuthMethod] = useState("email");
  const navigate = useNavigate();

  const handleAuthToggle = (method) => {
    setAuthMethod(method);
  };
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
  });

  const onFormSubmit = async (data) => {
    try {
      const response = await loginUser({
        email: data.email,
        password: data.password,
      });

      if (response.message === "Login successful") {
        const userProfileResponse = await getCurrentUser();

        const user = userProfileResponse.data;
        localStorage.setItem("user", JSON.stringify(user));

        navigate("/");
      } else {
        alert(response.message || "Invalid credentials");
      }
    } catch (err) {
      console.error("Login process failed:", err);
      alert(
        "An error occurred during login. Please ensure the server is running."
      );
    }
  };

  const onFormError = (errors) => {
    console.error("Form Validation Errors:", errors);
  };

  return (
    <div className="login-form">
      <h1>Sign In</h1>
      <p className="subtitle">Enter your credentials to access your account</p>

      <AuthToggle activeMethod={authMethod} onToggle={handleAuthToggle} />
      <form onSubmit={handleSubmit(onFormSubmit, onFormError)} noValidate>
        <div id="email-form" className={authMethod === "phone" ? "hidden" : ""}>
          <InputField
            id="email"
            label="Email Address"
            type="email"
            placeholder="enter your email"
            register={register}
            validationRules={{
              required: authMethod === "email" ? "Email is required" : false,
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address",
              },
            }}
            error={errors.email}
          />
        </div>

        <div id="phone-form" className={authMethod === "email" ? "hidden" : ""}>
          <InputField
            id="phone"
            label="Phone Number"
            type="tel"
            placeholder="enter your phone number"
            register={register}
            validationRules={{
              required:
                authMethod === "phone" ? "Phone number is required" : false,
              pattern: {
                value: /^[0-9]{10,15}$/,
                message: "Please enter a valid phone number",
              },
            }}
            error={errors.phone}
          />
        </div>

        <PasswordInputField register={register} error={errors.password} />

        <div className="options">
          <div className="remember-me">
            <input type="checkbox" id="remember" {...register("rememberMe")} />
            <label htmlFor="remember">Remember me</label>
          </div>
          <a href="#" className="forgot-password">
            Forgot password?
          </a>
        </div>

        <button type="submit" className="btn btn-primary" id="signin-btn">
          Sign In
        </button>
      </form>

      <div className="divider">
        <span>OR CONTINUE WITH</span>
      </div>

      <SocialLogin />
      <FormFooter />
    </div>
  );
};

export default LoginForm;
