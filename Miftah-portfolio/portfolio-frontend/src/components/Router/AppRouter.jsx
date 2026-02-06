import { Routes, Route } from "react-router-dom";
import SharedLayout from "./Layout/SharedLayout.jsx";
import Home from "../Home/Home.jsx"; // Import the new Home wrapper
import About from "../About/About.jsx";
import Services from "../Services/Services.jsx";
import Projects from "../Projects/Projects.jsx";
import Contact from "../Contact/Contact.jsx";
import Testimonial from "../Testimonial/Testimonial.jsx";
import Blogs from "../Blogs/Blogs.jsx";
import Pricing from "../Pricing/Pricing.jsx";
import Skills from "../Skills/Skills.jsx";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<SharedLayout />}>
        {/* Index route shows the Hero + Marquee */}
        <Route index element={<Home />} />
        <Route path="home" element={<Home />} />

        {/* Individual sub-pages */}
        <Route path="skills" element={<Skills />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="projects" element={<Projects />} />
        <Route path="contact" element={<Contact />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="testimonial" element={<Testimonial />} />
        <Route path="blog" element={<Blogs />} />
      </Route>
    </Routes>
  );
}
