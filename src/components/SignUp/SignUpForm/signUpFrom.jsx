import { useForm } from "react-hook-form";
import SignUpHeader from "./../SignUpHeader/signUpHeader";
import InputField from "./../Input/input";
import PasswordInput from "../PassInput.jsx/passInput";
import CheckboxGroup from "./../CheckBox/checkbox";
import SignUpFooter from "./../SignupFooter/signupFooter";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signupUser } from "../../../api/Signupapi";

const SignUpForm = () => {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ mode: "onBlur" });

  const password = useRef({});
  password.current = watch("password", "");

  const onFormSubmit = async (data) => {
    try {
      const response = await signupUser(data);

      if (response.token) {
        localStorage.setItem("token", response.token);
        localStorage.setItem("userId", response.userId);
        navigate("/");
      } else {
        setErrorMessage(response.message);
      }
    } catch (err) {
      setErrorMessage("An error occurred. Please try again later.");
      console.error("Signup Error:", err);
    }
  };

  const onFormError = (errors) => {
    console.error("Form Validation Errors:", errors);
  };

  return (
    <>
      <SignUpHeader />
      <form onSubmit={handleSubmit(onFormSubmit, onFormError)} noValidate>
        <div className="form-row">
          <InputField
            id="firstName"
            label="First Name"
            placeholder="Virat"
            iconClass="fa-regular fa-user"
            register={register}
            validationRules={{ required: "First name is required" }}
            error={errors.firstName}
          />
          <InputField
            id="lastName"
            label="Last Name"
            placeholder="Kohli"
            register={register}
            validationRules={{ required: "Last name is required" }}
            error={errors.lastName}
          />
        </div>

        <InputField
          id="email"
          label="Email Address"
          type="email"
          placeholder="virat@email.com"
          iconClass="fa-solid fa-envelope"
          register={register}
          validationRules={{
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email",
            },
          }}
          error={errors.email}
        />

        <InputField
          id="phone"
          label="Phone Number"
          type="tel"
          placeholder="+91 987654321"
          iconClass="fa-solid fa-phone"
          register={register}
          validationRules={{
            required: "Phone number is required",
            pattern: {
              value: /^[0-9]{10,15}$/,
              message: "Please enter a valid phone number",
            },
          }}
          error={errors.phone}
        />

        <PasswordInput
          id="password"
          label="Password"
          placeholder="Create a password"
          register={register}
          validationRules={{
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must be at least 8 characters",
            },
          }}
          error={errors.password}
        />

        <PasswordInput
          id="confirmPassword"
          label="Confirm Password"
          placeholder="Confirm your password"
          register={register}
          validationRules={{
            required: "Please confirm your password",
            validate: (value) =>
              value === password.current || "The passwords do not match",
          }}
          error={errors.confirmPassword}
        />

        <hr />

        <CheckboxGroup
          id="terms"
          register={register}
          validationRules={{ required: "You must accept the terms" }}
          error={errors.terms}
        />

        <CheckboxGroup id="deals" register={register} isOptional={true} />

        <button type="submit" className="submit-btn">
          Let's Go
        </button>

        {errorMessage && <p className="error">{errorMessage}</p>}
      </form>

      <SignUpFooter />
    </>
  );
};

export default SignUpForm;
