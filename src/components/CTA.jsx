import "../styles/CTA.css";
import { FaChevronDown } from "react-icons/fa";
import bg from "../images/cta-bg.jpg";

export default function CTA() {
  return (
    <section
      className="cta"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="cta-card">

        <div className="cta-text">
          <h2>Dictum nunc</h2>
          <p>
            Vel mattis integer pulvinar morbi quis amet eu.
            In nunc facilisis proin fermentum, consectetur cursus.
          </p>
        </div>

        <button className="cta-btn">
          Choose city
          <FaChevronDown />
        </button>

      </div>
    </section>
  );
}
