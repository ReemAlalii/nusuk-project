import { useState } from "react";
import Navbar from "./Navbar";
import Home from "./Home";
import Register from "./register";
import Login from "./login";
import { Routes,Route } from "react-router-dom";
import Booking from "./booking";
import Package from "./package";
import ForgotPassword from "./forgetPassword";
import VerifyCode from "./verifyCode";
import ResetPassword from "./resetPassword";

function App() {
  const [page, setPage] = useState("home");

  return (
    <>
     <Navbar/>
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/booking" element={<Booking/>}/>
      <Route path="/package" element={<Package/>}></Route>
      <Route path="/forgetpassword" element={<ForgotPassword/>}></Route>
      <Route path="/verifycode" element={<VerifyCode/>}></Route>
      <Route path="/resetpassword" element={<ResetPassword/>}></Route>
     </Routes> 
    </>
  );
}

export default App;





