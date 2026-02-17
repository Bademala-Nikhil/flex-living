import { useState } from "react";
import "../styles/Header.css";
import logo from "../images/logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-inner">

        {/* Logo */}
        <div className="logo">
          <img src={logo} alt="Flex Living" />
        </div>

        {/* Desktop Menu */}
        <nav className="menu">
          <a href="#">Home</a>
          <a href="#">Landlords</a>
          <a href="#">Blog</a>
          <a href="#">Contacts</a>
        </nav>

        {/* Hamburger */}
        <div
          className="hamburger"
          onClick={() => setMenuOpen(true)}
        >
          ☰
        </div>

      </div>

      {/* MOBILE FULL SCREEN MENU */}
      {menuOpen && (
        <div className="mobile-menu">

          {/* TOP BAR */}
          <div className="mobile-top">
            <img src={logo} alt="logo" />

            <div
              className="close"
              onClick={() => setMenuOpen(false)}
            >
              ✕
            </div>
          </div>

          {/* MENU ITEMS */}
          <div className="mobile-links">
            <a href="#">Home</a>
            <a href="#">Landlords</a>
            <a href="#">Blog</a>
            <a href="#">Contacts</a>
          </div>

        </div>
      )}
    </header>
  );
}
