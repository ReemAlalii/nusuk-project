import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import "./book.css";

export default function Booking() {
  const location = useLocation();
  const { caravanId, price } = location.state || {}; // البيانات من صفحة العروض

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    nationality: "",
    packageType: "",
    travelers: 1,
    startDate: "",
    endDate: "",
    notes: "",
    price: price || 0,
  });

  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  const USER_ID = "3fa85f64-5717-4562-b3fc-2c963f66afa6"; // مثال، ممكن تاخد من localStorage

  // جلب بيانات المستخدم
  useEffect(() => {
    axios
      .get(`http://nusuk.somee.com/api/Users/${USER_ID}`)
      .then((res) => {
        setUserData(res.data);
        setFormData((prev) => ({
          ...prev,
          name: res.data.userName,
          email: res.data.email,
          phone: res.data.phone,
          gender: res.data.gendre,
          nationality: res.data.nationality,
        }));
        setLoading(false);
      })
          .catch((err) => {
            console.error("Error fetching user data:", err);
            setLoading(false);
          });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const bookingData = {
      price: formData.price,
      userId: userData?.id,
      caravanId: caravanId,
      roleId: userData?.roleId,
      ...formData,
    };

    axios
      .post("http://nusuk.somee.com/api/Bookings", bookingData)
      .then((res) => {
        alert("تم إرسال بيانات الحجز بنجاح!");
        console.log(res.data);
      })
      .catch((err) => {
        console.error("Error submitting booking:", err);
        alert("حدث خطأ أثناء إرسال الحجز.");
      });
  };

  if (loading) return <p>جاري التحميل...</p>;

  return (
    <div className="content">
      <div className="containerr">
        <form onSubmit={handleSubmit}>
          <h1>صفحة الحجز</h1>
          <p>يرجى ملء البيانات لإتمام الحجز</p>

          <div>
            <label>الاسم الكامل:</label><br />
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>البريد الإلكتروني:</label><br />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>رقم الهاتف:</label><br />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>الجنس:</label><br />
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
            >
              <option value="">اختر الجنس</option>
              <option value="male">ذكر</option>
              <option value="female">أنثى</option>
            </select>
          </div>
          <div>
            <label>الباقة:</label><br />
            <select
              name="packageType"
              value={formData.packageType}
              onChange={handleChange}
              required
            >
              <option value="">اختر الباقة</option>
              <option value="hajj">حج</option>
              <option value="umrah">عمرة</option>
              <option value="combined">حج + عمرة</option>

            </select>
          </div>
          <div>
            <label>الجنسية:</label><br />
            <input
              type="text"
              name="nationality"
              value={formData.nationality}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>السعر:</label><br />
            <input
              type="text"
              name="price"
              value={formData.price}
              onChange={handleChange}
              readOnly
            />
          </div>
          <div>
            <input type="hidden" name="caravanId" value={caravanId}></input>
          </div>
          <button type="submit" className="button">
            إتمام الحجز
          </button>
        </form>
      </div>
    </div>
  );
}






