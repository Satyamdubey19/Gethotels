import { Link } from "react-router-dom";

const SignUpFooter = () => {
  return (
    <p className="signin-link">
      Already exploring with us? <Link to="/SignIn">Sign in here</Link>
    </p>
  );
};

export default SignUpFooter;