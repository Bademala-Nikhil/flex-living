import "../styles/Blog.css";
import { FaClock } from "react-icons/fa";

import blog1 from "../images/image1.jpg";
import blog2 from "../images/image2.jpg";
import blog3 from "../images/image3.jpg";

export default function Blog() {
  const data = [
    {
      img: blog1,
      title: "Turpis elit in dictum eget eget",
      text: "Convallis eu vel fames feugiat et venenatis nulla ipsum.",
      time: "1 min read",
    },
    {
      img: blog2,
      title: "Faucibus egestas ut sit purus ultricies at eu",
      text: "Viverra tellus risus lacus commodo urna fringilla cursus nulla amet.",
      time: "3 min read",
    },
    {
      img: blog3,
      title: "Feugiat gravida sed sit lacus sagittis",
      text: "Pellentesque ultricies hendrerit lacus lectus.",
      time: "3 min read",
    },
  ];

  return (
    <section className="blog">

      {/* HEADER */}
      <h2 className="blog-title">Read our blog</h2>

      {/* CARDS */}
      <div className="blog-slider">
        {data.map((item, index) => (
          <div className="blog-card" key={index}>

            {/* IMAGE */}
            <img src={item.img} alt="" />

            {/* CONTENT */}
            <div className="blog-content">
              <h3>{item.title}</h3>
              <p>{item.text}</p>

              <div className="time">
                <FaClock />
                <span>{item.time}</span>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* BUTTON */}
      <button className="blog-btn">Read more</button>

    </section>
  );
}
