import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Auth.css";
import { withTheme } from "@emotion/react";


export default function Register() {
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  const navigate = useNavigate();
  const [passwordError, setPasswordError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    // roleId:"3fa85f64-5717-4562-b3fc-2c963f66afa6",   
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    if (!passwordRegex.test(formData.password)) {
      setPasswordError(
        "كلمة المرور يجب أن تحتوي على أحرف كبيرة أو صغيرة، رقم، ورمز خاص، وبطول 8 أحرف على الأقل"
      );
      setTimeout(() => {
        setPasswordError("");
      }, 3000);
      return;
    }
      try {
        const response = await axios.post(
          "http://nusuk.somee.com/api/Auth/register",
          formData

        );

        setMessage("تم إنشاء الحساب بنجاح!");

        setTimeout(() => {
          navigate("/login");
        }, 2000);

      } catch (err) {
        console.error(err);

        if (err.response && err.response.data) {
          setError(err.response.data.message || "حدث خطأ في التسجيل");
        } else {
          setError("خطأ غير متوقع");
        }
      }
    };

    return (
      <div className="auth-container">
        <div className="auth-box">
          <h2>إنشاء حساب</h2>

          {error && <p style={{ color: "red" }}>{error}</p>}
          {message && <p style={{ color: "green" }}>{message}</p>}

          <form onSubmit={handleSubmit} autoComplete="off">
            <input
              type="text"
              name="name"
              placeholder="الاسم الكامل"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="البريد الإلكتروني"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="كلمة المرور"
              value={formData.password}
              onChange={handleChange}
              required
            />
              {passwordError &&<p style={{color:"red"}}>{passwordError}</p>}
            <button className="auth-btn" type="submit">
              إنشاء حساب
            </button>
          </form>
        </div>
      </div>
    );
  }


