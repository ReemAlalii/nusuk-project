// import React from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./book.css";
// import { getUserId } from "./authh";

// export default function Booking() {
//   const location = useLocation();

//   const { caravanId, price, pckageName } = location.state || {}; // البيانات من صفحة العروض
//   const navigate = useNavigate();

//   // const [formData, setFormData] = useState({
//   //   userName: "",
//   //   email: "",
//   //   phone: "",
//   //   gender: "",
//   //   nationality: "",
//   //   pckageName: pckageName,
//   //   price: price || 0,
//   // });


//   // const handleChange = (e) => {
//   //   setFormData({ ...formData, [e.target.name]: e.target.value });
//   // };
//   const userId = getUserId();
//   if (!userId) {
//     alert("userId not found");
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // const token = localStorage.getItem("token");


//     const bookingData = {
//       userId: String(userId),
//       caravanId: caravanId,
//       pckageName: pckageName,
//       price: price,
//       // ...formData,
//     };

//     axios
//       .post(
//         "http://nusuk.somee.com/api/Bookings",
//         bookingData,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//           },
//         }
//       )
//       .then((res) => {
//         alert("تم الحجز بنجاح 🎉");
//         console.log(res.data);
//       })
//       .catch((err) => {
//         console.error(err.response?.data || err);
//         alert("فشل الحجز");
//       });

//     return (
//       <div className="content">
//         <div className="containerr">
//           <form onSubmit={handleSubmit}>
//             <h1>صفحة الحجز</h1>
//             <p>يرجى ملء البيانات لإتمام الحجز</p>
//             <div>
//               <label>السعر:</label><br />
//               <input
//                 type="text"
//                 name="price"
//                 value={price}
//                 readOnly
//               />
//             </div>
//             <div>
//               <label>نوع الباقة:</label><br />
//               <input
//                 type="text"
//                 name="pckageName"
//                 value={pckageName}
//                 readOnly
//               />
//             </div>
//             <div>
//               {/* <label>رقم القافلة:</label><br />
//             <input
//               type="text"
//               name="caravanId"
//               value={caravanId}
//               // onChange={handleChange}
//               readOnly
//             /> */}
//             </div>
//             <button type="submit" className="button">
//               إتمام الحجز
//             </button>
//           </form>
//         </div>
//       </div>
//     );
//   }



import React from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import "./book.css";
import { getUserId } from "./authh";

export default function Booking() {
  const location = useLocation();
  const { caravanId, price, pckageName } = location.state || {};

  const userId = getUserId();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!userId) {
      alert("userId not found");
      return;
    }

    const bookingData = {
      userId: userId,          // GUID
      caravanId: caravanId,
      pckageName: pckageName,
      price: price,
    };

    axios
      .post(
        "http://nusuk.somee.com/api/Bookings",
        bookingData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      )
      .then((res) => {
        alert("تم الحجز بنجاح 🎉");
        console.log(res.data);
      })
      .catch((err) => {
        console.error(err.response?.data || err);
        alert("فشل الحجز");
      });
  };

  return (
    <div className="content">
      <div className="containerr">
        <form onSubmit={handleSubmit}>
          <h1>صفحة الحجز</h1>
          <p>يرجى ملء البيانات لإتمام الحجز</p>

          <div>
            <label>السعر:</label><br />
            <input type="text" value={price} readOnly />
          </div>

          <div>
            <label>نوع الباقة:</label><br />
            <input type="text" value={pckageName} readOnly />
          </div>

          <button type="submit" className="button">
            إتمام الحجز
          </button>
        </form>
      </div>
    </div>
  );
}