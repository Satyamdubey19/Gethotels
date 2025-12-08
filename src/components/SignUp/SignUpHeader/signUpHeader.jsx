import { Link } from "react-router-dom";

const SignUpHeader = () => {
  return (
    <>
      <div className="logo">
        <Link to="/">
          <img src="/assets/img/Logo.png" alt="logo" />
        </Link>
      </div>
      <h1>Perfect Place for your destination</h1>
      <p className="subtitle">
        Join millions of adventurers discovering extraordinary stays worldwide
      </p>
    </>
  );
};

export default SignUpHeader;