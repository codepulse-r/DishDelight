import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "./authSlice";
import Swal from "sweetalert2";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = () => {
    const savedEmail = localStorage.getItem("email");
    const savedPassword = localStorage.getItem("password");

    if (email !== savedEmail || password !== savedPassword) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: "Invalid Details. Please check your credentials or Register first.",
      });
      return;
    }

    dispatch(
      login({
        email: email,
      })
    );

    Swal.fire({
      icon: "success",
      title: "Welcome Back!",
      text: "Login Successful.",
      timer: 1500,
      showConfirmButton: false,
    }).then(() => {
      navigate("/cart");
    });
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-card">
        
        <div className="auth-header">
          <div className="auth-icon">
            <i className="fas fa-sign-in-alt"></i>
          </div>
          <h1>Welcome Back</h1>
          <p>Sign in to your DishDelight account</p>
        </div>

        <div className="auth-form">
          <div className="auth-input-group">
            <i className="far fa-envelope"></i>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="auth-input-group">
            <i className="fas fa-lock"></i>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="auth-btn" onClick={handleLogin}>
            Login <i className="fas fa-arrow-right"></i>
          </button>
        </div>

        <div className="auth-footer">
          Don't have an account?{" "}
          <span className="auth-link" onClick={() => navigate("/register")}>
            Register here
          </span>
        </div>

      </div>
    </div>
  );
}

export default Login;