import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import api from '../utils/axios';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    
    try {
      const response = await api.post('/login', { email, password });
      console.log(response.data);
      
      if (response.data.message === "Login successful") {
        localStorage.setItem("username", response.data.user.username);
        localStorage.setItem("userId", response.data.user.id);
        window.location.href = "/";
      } else {
        setError("Invalid credentials");
      }
    } catch (error) {
      console.error('Error during login:', error);
      setError(error.response?.data?.error || "Login failed. Please try again.");
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Sign In</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="login-button">Login</button>
        </form>
        <p className="register-link">
          New here? <a href="/Signup">Create an account</a>
        </p>
      </div>
    </div>
  );
};

export default Login;