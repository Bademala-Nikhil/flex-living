import "../styles/UsefulLinks.css";
import { FaArrowRight } from "react-icons/fa";

export default function UsefulLinks() {
  const leftLinks = [
    "West London Apartments",
    "Riverside Apartments",
    "Apartments in Finance Sector City of London",
    "Apartments in Soho, Fitrovia",
    "East London Apartments",
  ];

  const rightLinks = [
    "Suitable for Families or Groups",
    "Apartments with Parking",
    "Apartments with Elevator",
    "Apartments suitable for physical disabilities",
  ];

  return (
    <section className="useful">

      {/* TITLE */}
      <h2 className="useful-title">Useful links</h2>

      {/* LINKS */}
      <div className="useful-grid">

        {/* LEFT */}
        <div className="useful-col">
          {leftLinks.map((item, index) => (
            <a href="#" key={index} className="link">
              {item}
              <FaArrowRight />
            </a>
          ))}
        </div>

        {/* RIGHT */}
        <div className="useful-col">
          {rightLinks.map((item, index) => (
            <a href="#" key={index} className="link">
              {item}
              <FaArrowRight />
            </a>
          ))}
        </div>

      </div>

    </section>
  );
}
