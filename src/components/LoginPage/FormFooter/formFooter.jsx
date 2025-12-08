// import './../logIn.css'
import { useNavigate } from "react-router-dom";
const FormFooter = () => {
  const navigate = useNavigate();
  return (
    <>
      <p className="signup-link">
        Don't have an account?{" "}
        <span className="link-span"
          onClick={() => navigate("/Signup")}
        >
          Sign up
        </span>
      </p>
      <p className="admin-signup-link">
        Sign In as an admin?{" "}
        <span className="link-span"
          onClick={() => navigate("/adminSignin")}
        >
          Sign up
        </span>
      </p>
    </>
  );
};

export default FormFooter;
