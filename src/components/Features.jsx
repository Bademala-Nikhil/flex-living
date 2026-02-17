import "../styles/Features.css";
import { FaCalendarAlt, FaCouch, FaWifi, FaCommentDots } from "react-icons/fa";

export default function Features() {
  return (
    <section className="features">

      {/* TITLE */}
      <div className="features-header">
        <h2>Id aliquam molestie nunc quis turpis imperdiet quis</h2>
        <p>
          Euismod condimentum tempus quis nibh. Accumsan imperdiet non vulputate
          venenatis, lorem amet, purus amet, sagittis. Cum orci quam enim
          adipiscing interdum purus.
        </p>
      </div>

      {/* CARDS */}
      <div className="features-grid">

        <div className="feature-card">
          <FaCalendarAlt className="icon" />
          <h3>Flexible living</h3>
          <p>
            Stay as long or as little as you need with month-to-month contracts
          </p>
        </div>

        <div className="feature-card">
          <FaCouch className="icon" />
          <h3>Move-in ready</h3>
          <p>Ready to move in with everything you need</p>
        </div>

        <div className="feature-card">
          <FaWifi className="icon" />
          <h3>High-speed Wi-Fi</h3>
          <p>
            Best in class internet speeds suitable for working from home
          </p>
        </div>

        <div className="feature-card">
          <FaCommentDots className="icon" />
          <h3>24/7 support</h3>
          <p>On hand team for any issues you have</p>
        </div>

      </div>

    </section>
  );
}
