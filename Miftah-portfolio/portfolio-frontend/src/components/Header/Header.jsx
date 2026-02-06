import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { BsArrowUpRight } from "react-icons/bs";
import "./header.css";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Me", path: "/about" },
  { name: "Portfolio", path: "/projects" },
  { name: "Skills", path: "/skills" },
  { name: "Services", path: "/services" },
  { name: "Testimonial", path: "/testimonial" },
  { name: "Contact", path: "/contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const { pathname } = useLocation(); // Useful for styling the "active" link

  // Handle Sticky Header on Scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header className={`header-section ${isSticky ? "menu-fixed" : ""}`}>
      <div className="container">
        <div className="header-wrapper">
          <div className="main-logo">
            <Link to="/" className="logo">
              <h4>
                M<span className="txt-orange">i</span>fta
              </h4>
            </Link>
          </div>

          {/* Navigation Menu */}
          <ul className={`main-menu ${isOpen ? "active" : ""}`}>
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={pathname === link.path ? "current-menu" : ""}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="menu-components d-flex align-items-center">
            <Link to="/contact" className="d-none d-xl-flex lets-talk">
              Let's Talk <BsArrowUpRight className="ms-2" />
            </Link>

            {/* Hamburger Button */}
            <button
              className={`header-bar d-lg-none ${isOpen ? "active" : ""}`}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
