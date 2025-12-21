import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Auth.css";
import { jwtDecode } from "jwt-decode";

export default function Register() {
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  const navigate = useNavigate();
  const [passwordError, setPasswordError] = useState("");
  const [success, setSuccess] = useState("");  // نستخدم هذه الرسالة لنجاح العملية
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    nationality: "",
    gendre: "",  // تصحيح الكلمة من gendre إلى gender
  });
  const [error, setError] = useState("");  // نعرض الأخطاء هنا

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (e.target.name === "password") {
      setPasswordError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // إعادة تعيين رسالة الخطأ
    setSuccess(""); // إعادة تعيين رسالة النجاح

    if (!passwordRegex.test(formData.password)) {
      setPasswordError(
        "كلمة المرور يجب أن تحتوي على أحرف كبيرة أو صغيرة، رقم، ورمز خاص، وبطول 8 أحرف على الأقل"
      );

      setTimeout(() => {
        setPasswordError("");  // مسح رسالة الخطأ بعد 3 ثواني
      }, 3000);
      return;
    }

    try {
      const response = await axios.post(
        "http://nusuk.somee.com/api/Auth/register",
        formData
      );
      setSuccess("تم إنشاء الحساب بنجاح!");  // تحديد رسالة النجاح هنا
      setFormData({
        name: "",
        email: "",
        password: "",
        phone: "",
        nationality: "",
        gendre: "",  // إعادة تعيين الحقول بعد التسجيل
      });
      setPasswordError(""); // مسح خطأ كلمة المرور

      setTimeout(() => {
        navigate("/login");  // الانتقال إلى صفحة تسجيل الدخول بعد 2 ثانية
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






 