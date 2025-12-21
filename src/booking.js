import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./book.css";

export default function Booking() {
  const location = useLocation();

  const { caravanId, price,packageType } = location.state || {}; // البيانات من صفحة العروض
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    phone: "",
    gender: "",
    nationality: "",
    packageType: packageType,
    price: price || 0,
  });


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
          gender: res.data.gender,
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
            <label>السعر:</label><br />
            <input
              type="text"
              name="price"
              value={price}
              readOnly
            />
          </div>
          <div>
            <label>نوع الباقة:</label><br />
            <input
              type="text"
              name="packageType"
              value={packageType}
              readOnly
            />
          </div>
         <div>
            <label>رقم القافلة:</label><br />
            <input
              type="text"
              name="caravanId"
              value={caravanId}
              // onChange={handleChange}
              readOnly
            />
          </div>
          <button type="submit" className="button">
            إتمام الحجز
          </button>
        </form>
      </div>
    </div>
  );
}



