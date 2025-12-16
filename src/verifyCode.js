import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function VerifyCode() {
  const navigate = useNavigate();

  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const email = localStorage.getItem("resetEmail"); // جلب الإيميل

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      await axios.post("http://nusuk.somee.com/api/Auth/verfiy", {
        email,
        code,
      });

      setMessage("تم التحقق من الكود بنجاح!");

      setTimeout(() => {
        navigate("/resetpassword");
      }, 1500);

    } catch (err) {
      setError("الكود غير صحيح، حاول مرة أخرى");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>تأكيد الكود</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="أدخل كود التحقق"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />

          <button className="auth-btn" type="submit">
            تأكيد
          </button>
        </form>

        {error && <p style={{ color: "red" }}>{error}</p>}
        {message && <p style={{ color: "green" }}>{message}</p>}
      </div>
    </div>
  );
}


