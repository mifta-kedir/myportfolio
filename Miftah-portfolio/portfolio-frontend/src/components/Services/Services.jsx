import { motion } from "framer-motion";
import { BsArrowUpRight } from "react-icons/bs";
import "./services.css";

export default function Services() {
  const services = [
    {
      title: "Web Development",
      desc: "Full-stack web applications with React and Node.js.",
    },
    {
      title: "Product Strategy",
      desc: "Turning complex requirements into scalable digital workflows.",
    },
    // {
    //   title: "UI/UX Design",
    //   desc: "Crafting intuitive interfaces for technical users.",
    // },
    {
      title: "Tech Integration",
      desc: "Bridging real-world operations with modern software solutions.",
    },
  ];

  return (
    <section id="services" className="services section-pt">
      <div className="container">
        <motion.div
          className="section-title d-flex justify-content-between align-items-center mb-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3>Latest Services</h3>
          <span className="d-none d-md-block" />
        </motion.div>

        <div className="service-item-wrapper">
          {services.map((s, i) => (
            <motion.div
              className="service-item"
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="service-content-left">
                <span className="service-number">0{i + 1}</span>
                <h4 className="service-thumb">{s.title}</h4>
              </div>

              <div className="service-panel">
                <p>{s.desc}</p>
              </div>

              {/* <div className="btn-wrapper">
                <div className="bttn-round">
                  <BsArrowUpRight className="btn-txt" />
                </div>
              </div> */}
            </motion.div>
          ))}
        </div>

        {/* <div className="view-all-btn-wrapper">
          <button className="bttn bttn-primary">View All Services</button>
        </div> */}
      </div>
    </section>
  );
}
