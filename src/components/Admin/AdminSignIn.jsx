import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminSignin.css";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!userId || !password) {
      setError("Please enter both username and password.");
      return;
    }
    try {
      const response = await fetch("https://localhost:7222/api/admin/login", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({ userId, password }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.message || "Login failed. Please try again.");
        return;
      }
      localStorage.setItem("adminToken", result.token);
      navigate("/admin");
    } catch (err) {
      setError("Error during login--------" + err.message);
      return;
    }
  };

  return (
    <div className="admin-login-container">
      <form className="admin-login-box" onSubmit={handleLogin}>
        <h2>Admin Login</h2>

        <div className="input-group">
          <label>User ID</label>
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="Enter user ID"
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />
        </div>

        {error && <p className="error-msg">{error}</p>}

        <button type="submit" className="admin-login-btn">
          Sign In
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
