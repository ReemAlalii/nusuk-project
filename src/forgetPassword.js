import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      // استدعاء API لإرسال رابط إعادة تعيين كلمة السر
      await axios.post("http://nusuk.somee.com/api/Auth/sendopt", { email });
      
      localStorage.setItem("resetEmail",email);
      // رسالة نجاح
      setMessage("تم إرسال رابط إعادة تعيين كلمة السر على بريدك الإلكتروني!");

      // بعد 2 ثانية، نوجه المستخدم لصفحة التحقق
      setTimeout(() => {
        navigate("/verifycode"); // ← هذا Route صفحة VerifyCode
      }, 2000);

    } catch (err) {
      console.error(err);
      setError("حدث خطأ، حاول مرة أخرى");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>نسيت كلمة السر</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="أدخل بريدك الإلكتروني"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button className="auth-btn" type="submit" >
            إرسال رابط إعادة التعيين
          </button>
        </form>

        {/* رسائل الخطأ أو النجاح */}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {message && <p style={{ color: "green" }}>{message}</p>}
      </div>
    </div>
  );
}



