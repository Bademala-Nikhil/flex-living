import "../styles/Corporate.css";
import { FaSearch, FaUser, FaFileAlt } from "react-icons/fa";

export default function Corporate() {
  return (
    <section className="corporate">

      {/* HEADER */}
      <div className="corporate-header">
        <h2>Corporate Partnerships</h2>
        <p>
          We work with 100+ companies to meet accommodation needs in London.
          Offer a dedicated booking manager that can help to find properties for
          your needs.
        </p>
      </div>

      {/* CARDS */}
      <div className="corporate-grid">

        <div className="corporate-card">
          <FaSearch className="icon" />
          <h3>Booking manager</h3>
          <p>We do the searching for you</p>
        </div>

        <div className="corporate-card">
          <FaUser className="icon" />
          <h3>Account manager</h3>
          <p>Preferred partner rates</p>
        </div>

        <div className="corporate-card">
          <FaFileAlt className="icon" />
          <h3>Flexible terms</h3>
          <p>Extend on short notice</p>
        </div>

      </div>

    </section>
  );
}
