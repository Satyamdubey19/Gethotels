import { useEffect } from "react";
import "./logIn.css";
import LoginForm from "./LoginForm/loginForm";

const LogInPage = () => {
  useEffect(() => {
    document.body.classList.add("login-page-active");

    return () => {
      document.body.classList.remove("login-page-active");
    };
  }, []);

  return (
    <div className="login-container">
      <div className="login-hero">
        <h2>Welcome Back to your place!</h2>
        <p>
          Securely access your account to manage your projects and track your progress. We've got you covered.
        </p>
        <div className="login-illustration">
         
          <i className="fa-solid fa-cloud" style={{ fontSize: '80px', color: 'var(--accent)', opacity: 0.6 }}></i>
        </div>
      </div>
      <div className="login-form-wrapper">
        <LoginForm />
      </div>
    </div>
  );
};

export default LogInPage;