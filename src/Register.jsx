import React, { useState } from "react";
import "./Register.css";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = () => {
    if (name.trim() === "" || email.trim() === "" || password.trim() === "") {
      Swal.fire({
        icon: "warning",
        title: "Missing Fields",
        text: "Please fill in all the details to register.",
      });
      return;
    }

    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    Swal.fire({
      icon: "success",
      title: "Registration Successful!",
      text: "Welcome to DishDelight. Please login to continue.",
      timer: 2000,
      showConfirmButton: false
    }).then(() => {
      navigate("/login");
    });
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-card">
        
        <div className="auth-header">
          <div className="auth-icon">
            <i className="fas fa-user-plus"></i>
          </div>
          <h1>Create Account</h1>
          <p>Join DishDelight and start ordering today</p>
        </div>

        <div className="auth-form">
          <div className="auth-input-group">
            <i className="far fa-user"></i>
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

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
              placeholder="Create Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="auth-btn" onClick={handleRegister}>
            Register Account <i className="fas fa-arrow-right"></i>
          </button>
        </div>

        <div className="auth-footer">
          Already have an account?{" "}
          <span className="auth-link" onClick={() => navigate("/login")}>
            Login here
          </span>
        </div>

      </div>
    </div>
  );
}

export default Register;