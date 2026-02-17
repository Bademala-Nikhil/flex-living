import "../styles/Flexible.css";
import img1 from "../images/img1.jpg";
import img2 from "../images/img2.jpg";
import img3 from "../images/img3.png";
import img4 from "../images/img4.jpg";

export default function Flexible() {
  return (
    <section className="flexible">

      <div className="flexible-inner">

        {/* LEFT IMAGES */}
        <div className="flexible-left">
          <img src={img1} alt="" />
          <img src={img2} alt="" />
          <img src={img3} alt="" />
          <img src={img4} alt="" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="flexible-right">
          <div className="text-box">
            <h2>The future is flexible</h2>
            <p>
              We believe in a world where finding a home is just a click away.
              Whether you’re selling your home, travelling for work or moving to
              a new city. Just bring your bags, and we’ll handle the rest.
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}
