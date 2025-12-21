import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Register() {
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  const navigate = useNavigate();
  const [passwordError, setPasswordError] = useState("");
  const [success, setSuccess] = useState("");  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    nationality: "",
    gendre: "",  
  });
  const [error, setError] = useState("");  

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (e.target.name === "password") {
      setPasswordError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(""); 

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
       const token = response.data.token;
       localStorage.setItem("token",token);
      setSuccess("تم إنشاء الحساب بنجاح!");  
      setFormData({
        name: "",
        email: "",
        password: "",
        phone: "",
        nationality: "",
        gendre: "",  
      });
      setPasswordError(""); 

      setTimeout(() => {
        navigate("/login");  
      }, 4000);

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
        {success && <p style={{ color: "green" }}>{success}</p>}  {/* عرض رسالة النجاح */}
        {error && <p style={{ color: "red" }}>{error}</p>}  {/* عرض رسالة الخطأ */}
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
          <input
            type="tel"
            name="phone"
            placeholder="رقم الهاتف"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="nationality"
            placeholder="الجنسية"
            value={formData.nationality}
            onChange={handleChange}
            required
          />
          <select
            name="gendre"  // تصحيح الكلمة من gendre إلى gender
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option value="">اختر الجنس</option>
            <option value="male">ذكر</option>

            <option value="female">أنثى</option>
          </select>
          {passwordError && <p style={{ color: "red" }}>{passwordError}</p>}  {/* عرض خطأ كلمة المرور */}
          <button className="auth-btn" type="submit">
            إنشاء حساب
          </button>
        </form>
      </div>
    </div>
  );
}











 