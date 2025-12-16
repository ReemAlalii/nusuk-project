import React from "react";
import "./App.css";
import Logo from "../src/assets/logo.png";
import { Link } from "react-router-dom";


function Navbar({ setPage }) {
    return (
        <div className="home-container">
            <nav className="navbar">
                <img src={Logo} alt="Logo" className="logo" />

                <ul className="nav-links">
                   <li><Link to="">الرئيسية</Link></li>
                    <li><Link to="/package">الباقات</Link></li>
                    <li><Link to="/booking">الحجز</Link></li>
                    <li><Link to="/Login">تسجيل الدخول</Link></li>
                    <li><Link to="/Register">إنشاء حساب</Link></li>
                </ul>
            </nav>
        </div>
    );
}

export default Navbar;
