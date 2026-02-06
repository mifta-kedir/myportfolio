import { motion } from "framer-motion";
import miftah from "../../assets/images/about/profile-pic.jpeg";
import arrowSvg from "../../assets/images/about/arrow.svg";
import shapeBlack from "../../assets/images/about/arrow-white.svg";
import "./about.css";

export default function About() {
  return (
    <section
      id="about"
      className="about section-pt"
      style={{
        "--arrow-url": `url(${arrowSvg})`,
        "--shape-url": `url(${shapeBlack})`,
      }}
    >
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3>About Me</h3>
        </motion.div>

        <motion.h5
          className="about-info"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
        >
          I’m Mifta Mohammed, a{" "}
          <span
            style={{
              "--color": "var(--txt-orange)",
            }}
          >
            Full Stack Developer
          </span>{" "}
          with a background in{" "}
          <span className="txt-orange">Construction Technology Management</span>{" "}
          and one year of hands-on experience in the field. I transitioned into
          software development with a strong interest in building practical,
          technology-driven solutions that improve workflows, efficiency, and
          decision-making in real-world environments.
        </motion.h5>

        <div className="row align-items-center">
          <div className="col-md-6">
            <motion.div
              className="year-exp"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <div className="year-exp-inner">
                <span>2+</span>
                <h4>Years Experience</h4>
              </div>
            </motion.div>
          </div>

          <div className="col-md-6">
            <motion.div
              className="about-img-wrapper"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src={miftah}
                alt="Mifta Mohammed Profile"
                className="profile-img"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
