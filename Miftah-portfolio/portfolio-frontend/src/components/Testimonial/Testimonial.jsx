import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import img1 from "../../assets/images/testimonial/image1.png";
import birhan from "../../assets/images/testimonial/birhan.jpg";

import "./testimonial.css";

export default function Testimonial() {
  const [index, setIndex] = useState(0);

  const data = [
    {
      id: 1,
      image: birhan,
      name: "Berhanu Mengesha",
      role: "Full Stack Developer",
      text: "Mifta is a disciplined Full Stack Developer who bridges the gap between physical infrastructure and digital innovation. With a year of hands-on experience in construction technology, he excels at creating robust React and Node.js applications that solve practical efficiency gaps. He is a meticulous architect of both systems and software.",
    },
    {
      id: 2,
      image: img1,
      name: "Esther Howard",
      role: "Web Developer",
      text: "The integration of construction logic into digital tools was seamless. Highly recommend for technical projects.",
    },
  ];

  const nextSlide = () =>
    setIndex((prev) => (prev === data.length - 1 ? 0 : prev + 1));
  const prevSlide = () =>
    setIndex((prev) => (prev === 0 ? data.length - 1 : prev - 1));

  return (
    <section id="testimonial" className="testimonial section-pt">
      <div className="container">
        {/* Background Title - Now Centered and at the absolute top */}
        <h3 className="testimonial-bg-title">Testimonial</h3>

        <div className="testimonial-grid">
          {/* Content Area */}
          <div className="testimonial-content">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <p className="quote">"{data[index].text}"</p>
                <div className="author">
                  <h4>{data[index].name}</h4>
                  <span>{data[index].role}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="testimonial-btns">
              <button onClick={prevSlide} className="nav-btn">
                <FaArrowLeft />
              </button>
              <button onClick={nextSlide} className="nav-btn">
                <FaArrowRight />
              </button>
            </div>
          </div>

          {/* Image Area - Centered Wrapper */}
          <div className="testimonial-image-wrapper">
            <motion.img
              key={index}
              src={data[index].image}
              alt={data[index].name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="testimonial-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
