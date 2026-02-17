import "../styles/Bespoke.css";
import bespoke from "../images/bespoke.png";
export default function Bespoke() {
  return (
    <section className="bespoke">

      {/* BACKGROUND IMAGE */}
      <img src={bespoke} alt="Bespoke" className="bespoke-bg" />

      {/* OVERLAY */}
      <div className="overlay"></div>

      {/* CONTENT */}
      <div className="bespoke-content">
        <div className="text-box">

          <div className="title-box">
            <h2>Bespoke spaces</h2>
            <p>
              Expertly designed to create extraordinary spaces with the flexible
              renter in mind
            </p>
          </div>

          <button className="book-btn">Start booking</button>

        </div>
      </div>

    </section>
  );
}
