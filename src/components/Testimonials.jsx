import "../styles/Testimonials.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useRef, useState, useEffect } from "react";

import user1 from "../images/user1.png";
import user2 from "../images/user2.png";
import user3 from "../images/user3.png";

export default function Testimonials() {
  const sliderRef = useRef();
  const [activeIndex, setActiveIndex] = useState(1);

  const data = [
    {
      name: "Annie",
      role: "Landlord in SE1",
      img: user1,
      text: "Nascetur urna, fusce consectetur massa nulla viverra aenean semper. Dignissim nibh sed condimentum eget ac suspendisse eget amet integer.",
    },
    {
      name: "Gabriel",
      role: "Landlord in E14",
      img: user2,
      text: "Nascetur urna, fusce consectetur massa nulla viverra aenean semper. Dignissim nibh sed condimentum eget ac suspendisse eget amet integer.",
    },
    {
      name: "John",
      role: "Landlord in W1",
      img: user3,
      text: "Nascetur urna, fusce consectetur massa nulla viverra aenean semper.",
    },
  ];

  /* Detect center card */
  useEffect(() => {
    const slider = sliderRef.current;

    const handleScroll = () => {
      const center = slider.scrollLeft + slider.offsetWidth / 2;
      const cards = Array.from(slider.children);

      let closest = 0;
      let minDistance = Infinity;

      cards.forEach((card, index) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(center - cardCenter);

        if (distance < minDistance) {
          minDistance = distance;
          closest = index;
        }
      });

      setActiveIndex(closest);
    };

    slider.addEventListener("scroll", handleScroll);

    return () => slider.removeEventListener("scroll", handleScroll);
  }, []);

  /* Scroll to exact card */
  const scrollToIndex = (index) => {
    const slider = sliderRef.current;
    const card = slider.children[index];

    if (card) {
      slider.scrollTo({
        left: card.offsetLeft - slider.offsetWidth / 2 + card.offsetWidth / 2,
        behavior: "smooth",
      });
    }
  };

  const scrollLeft = () => {
    if (activeIndex > 0) scrollToIndex(activeIndex - 1);
  };

  const scrollRight = () => {
    if (activeIndex < data.length - 1) scrollToIndex(activeIndex + 1);
  };

  return (
    <section className="testimonials">

      {/* HEADER */}
      <div className="testimonials-header">
        <h2>What our partners think</h2>
        <p>See what our partners say about us</p>
      </div>

      {/* SLIDER */}
      <div className="slider" ref={sliderRef}>
        {data.map((item, index) => (
          <div
            className={`testimonial-card ${
              index === activeIndex ? "active" : ""
            }`}
            key={index}
          >
            <div className="user">
              <img src={item.img} alt="" />
              <div>
                <h4>{item.name}</h4>
                <span>{item.role}</span>
              </div>
            </div>

            <p className="review">{item.text}</p>
          </div>
        ))}
      </div>

      {/* ARROWS */}
      <div className="arrows">
        <button onClick={scrollLeft}>
          <FaChevronLeft />
        </button>
        <button onClick={scrollRight}>
          <FaChevronRight />
        </button>
      </div>

    </section>
  );
}
