import "../styles/Locations.css";
import loc1 from "../images/loc1.jpg";
import loc2 from "../images/loc2.jpg";
import loc3 from "../images/loc3.jpg";
import loc4 from "../images/loc4.jpg";
import loc5 from "../images/loc5.jpg";
import loc6 from "../images/loc6.jpg";

export default function Locations() {
  const locations = [
    { name: "Shoreditch", img: loc1 },
    { name: "City of London", img:loc2 },
    { name: "The West End", img: loc3 },
    { name: "Kensington", img: loc4 },
    { name: "Kingston-Upon-Thames", img: loc5 },
    { name: "Hammersmith", img: loc6 },
  ];

  return (
    <section className="locations">

      {/* TITLE */}
      <h2 className="locations-title">Choose your location</h2>

      {/* CARDS */}
      <div className="locations-grid">
        {locations.map((loc, index) => (
          <div className="location-card" key={index}>
            <img src={loc.img} alt={loc.name} />
            <p>{loc.name}</p>
          </div>
        ))}
      </div>

      {/* BUTTON */}
      <button className="view-btn">View all spaces</button>

    </section>
  );
}
