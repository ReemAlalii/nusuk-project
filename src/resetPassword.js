import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function ResetPassword() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const email = localStorage.getItem("resetEmail");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (password !== confirm) {
      setError("كلمتا المرور غير متطابقتين");
      return;
    }

    try {
      await axios.post("http://nusuk.somee.com/api/Auth/change-password", {
        email,
        password,
      });

      setMessage("تم تغيير كلمة السر بنجاح!");

      // بعد النجاح
      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      setError("حدث خطأ، حاول مرة أخرى");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>إعادة تعيين كلمة السر</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            placeholder="كلمة السر الجديدة"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="تأكيد كلمة السر"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />

          <button className="auth-btn" type="submit">
            تغيير كلمة السر
          </button>
        </form>

        {error && <p style={{ color: "red" }}>{error}</p>}
        {message && <p style={{ color: "green" }}>{message}</p>}
      </div>
    </div>
  );
}





