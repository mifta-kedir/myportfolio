import profilepic from "../../assets/images/hero/bannerprofile.jpeg";
import profilepicbig from "../../assets/images/hero/profile-pic-bg-dark.png";
import contacMe from "../../assets/images/hero/contact-me-txt.svg";
import arrow from "../../assets/images/hero/contact-me-arrow.svg";
import arrowHi from "../../assets/images/hero/hi.svg";
import lgArrow from "../../assets/images/hero/lg-arrow-dark.svg";
import resume from "../../assets/Supportive_Docs/Miftah_Mohammed_Resume.pdf";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaDownload } from "react-icons/fa";
import { BsArrowUpRight } from "react-icons/bs";
import "./hero.css";

export default function Hero() {
  return (
    <section className="hero section-pt">
      <div className="section-wrapper">
        <div className="container position-relative">
          <div className="bg-line" />

          {/* Profile Section */}
          <div className="profile-pic-wrapper d-none d-xl-block">
            <img
              className="profile-bg"
              src={profilepicbig}
              alt="background shape"
            />
            <motion.img
              className="profile-pic"
              src={profilepic}
              alt="Mifta Mohammed"
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
          </div>

          {/* Rotating Contact Badge */}
          <div className="contact-rotate-wrapper">
            <img
              className="contact-me-rotate"
              src={contacMe}
              alt="rotate text"
            />
            <a href="#contact" className="contact-me-arrow">
              <img src={arrow} alt="arrow" />
            </a>
          </div>

          {/* Intro Text */}
          <motion.div
            className="d-flex align-items-center mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h6>Hi there!&nbsp;</h6>
            <img className="hi-icon" src={arrowHi} alt="hi icon" />
            <h6>&nbsp;I'm</h6>
          </motion.div>

          <motion.h1
            className="display-1 fw-bold"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Mifta Mohammed
          </motion.h1>

          {/* Description */}
          <div className="row">
            <div className="col-xl-4 col-lg-4" />
            <div className="col-xl-6 col-lg-8">
              <motion.h6
                className="intro-info d-none d-md-block"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                A <strong>Full Stack Developer</strong> with a background in
                Construction Technology Management. I build practical,
                technology-driven solutions that improve workflows and
                efficiency in real-world environments.
              </motion.h6>
            </div>
          </div>

          {/* Actions */}
          <div className="d-none d-md-block mt-4">
            <div className="row align-items-center">
              <div className="col-md-4" />
              <div className="col-md-8">
                <div className="d-flex align-items-center flex-wrap gap-3">
                  <motion.div
                    className="btn-group-custom"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <a href="/contact" className="bttn bttn-primary me-3">
                      Let’s Talk <BsArrowUpRight />
                    </a>
                    <a
                      href={resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      download="Mifta_Mohammed_Resume.pdf"
                      className={`rounded-pill shadow-none bttn bttn-secondary`}
                    >
                      <FaDownload className="me-2" />
                      Download CV
                    </a>
                  </motion.div>

                  <motion.img
                    className="lg-arrow d-none d-lg-block"
                    src={lgArrow}
                    alt="decorator arrow"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                  />

                  <motion.ul
                    className="social-media d-flex align-items-center list-unstyled mb-0"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.4 }}
                  >
                    <li className="me-3">
                      <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <FaLinkedin />
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://github.com"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <FaGithub />
                      </a>
                    </li>
                  </motion.ul>
                </div>
              </div>
            </div>
          </div>

          {/* Background Profession Text */}
          <motion.span
            className="profession-bg-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.1 }}
            transition={{ delay: 1.5 }}
          >
            Full Stack Developer
          </motion.span>
        </div>
      </div>
    </section>
  );
}
