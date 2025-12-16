
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Auth.css";
import { Link } from "react-router-dom";
function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
   
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post(
        "http://nusuk.somee.com/api/Auth/login",   // ← غيّري الرابط حسب ال API
        formData
      );

      console.log(response.data);

      // إذا رجّع السيرفر token
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
      }
      const userId = response.data.userId || response.data.user?.id;
      if (userId) {
        localStorage.setItem("userId", userId);
      }

      alert("تم تسجيل الدخول بنجاح!");
      navigate("/booking");

    } catch (err) {
      console.error(err);
      setError("بيانات خاطئة، حاول مرة أخرى");
    }
  };
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>تسجيل الدخول</h2>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="البريد الإلكتروني"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            placeholder="كلمة المرور"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="submit" className="auth-btn" >دخول</button>
          <Link to="/forgetpassword" style={{ display: "block", marginTop: "10px", textDecoration: "none" }}>نسيت كلمة السر؟</Link>
        </form>
      </div>
    </div>
  );
}

export default Login;

