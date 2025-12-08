import { useEffect } from "react";
import "./signup.css";
import SignUpForm from "../SignUp/SignUpForm/signUpFrom";

const SignUpPage = () => {
  useEffect(() => {
    document.body.classList.add("signup-page-active");

    return () => {
      document.body.classList.remove("signup-page-active");
    };
  }, []);
  return (
    <div className="signup-page-wrapper">
      <div className="signup-hero">
        <h2>Start Your Adventure Today!</h2>
        <p>
          Join our community of travelers and unlock exclusive access to the
          best destinations and deals worldwide.
        </p>
        <div className="signup-illustration">
          <i
            className="fa-solid fa-plane-departure"
            style={{ fontSize: "80px", color: "var(--accent)", opacity: 0.6 }}
          ></i>
        </div>
      </div>
      <div className="signup-container">
        <SignUpForm />
      </div>
    </div>
  );
};

export default SignUpPage;
