import "../styles/Hero.css";
import bg from "../images/bg.jpg";

export default function Hero() {
  return (
    <section className="hero">

      {/* Background Image */}
      <img
        src={bg}
        alt="Hero"
        className="hero-bg"
      />

      {/* Left Content Box */}
      <div className="hero-content">
        <div className="text-wrapper">
          <h1>We rent your property</h1>
          <p>
            Flexible, stress-free renting solutions designed for
            landlords and tenants. We handle everything for you.
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="search-bar">

        <div className="search-item">
          🔍 <span>Select a city</span>
        </div>

        <div className="divider" />

        <div className="search-item">
          📅 <span>Move-in → Move-out</span>
        </div>

        <div className="divider" />

        <div className="search-item">
          👥 <span>Guests + 1 −</span>
        </div>

        <button className="search-btn">Search</button>

      </div>

    </section>
  );
}
