import "../styles/Footer.css";
import { FaLinkedinIn, FaFacebookF, FaTwitter } from "react-icons/fa";
import logo from "../images/logo.png";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-inner">

        {/* LEFT */}
        <div className="footer-left">

          <img src={logo} alt="logo" className="footer-logo" />

          <p className="contact">Contact number: 02033074477</p>

          <div className="socials">
            <FaLinkedinIn />
            <FaFacebookF />
            <FaTwitter />
          </div>

          <p className="copyright">© 2021 Flex Living</p>
        </div>

        {/* MENU */}
        <div className="footer-menu">

          <div>
            <h4>Company</h4>
            <a>Home</a>
            <a>About us</a>
            <a>Our team</a>
          </div>

          <div>
            <h4>Guests</h4>
            <a>Blog</a>
            <a>FAQ</a>
            <a>Career</a>
          </div>

          <div>
            <h4>Privacy</h4>
            <a>Terms of Service</a>
            <a>Privacy Policy</a>
          </div>

        </div>

        {/* RIGHT */}
        <div className="footer-subscribe">

          <h4>Stay up to date</h4>
          <p>Be the first to know about our newest apartments</p>

          <div class="footer-form">
            <input type="email" class="footer-input" placeholder="Enter your email" />
            <button class="footer-btn">Subscribe</button>
          </div>


        </div>

      </div>

    </footer>
  );
}
