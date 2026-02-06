import { useState } from "react";
import "./contact.css";
import { FaLinkedin, FaTelegram, FaFacebookF, FaGithub } from "react-icons/fa";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axiosBase from "../Api/axios";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axiosBase.post("/contact", formData);

      if (response.data.success) {
        toast.success("Message sent successfully!!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error("Server error");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to send message. Try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact section-mt">
      <div className="container contact-content">
        <div className="row">
          <div className="col-lg-6">
            <span className="large-txt">Let’s Work Together!</span>
            <p>
              Whether you have a question about construction tech, full-stack
              development, or just want to say hi, my inbox is always open.
            </p>

            <div className="social-media">
              <ul>
                <li>
                  <a href="#">
                    <FaLinkedin title="Linkedin" />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <FaGithub title="Github" />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <FaTelegram title="Telegram" />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <FaFacebookF title="Facebook" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-6">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="user-details">
                <div className="input-box">
                  <label className="details">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name} // Fixed: was form.name
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                  />
                </div>
                <div className="input-box">
                  <label className="details">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email} // Fixed: was form.email
                    onChange={handleChange}
                    placeholder="Your Email"
                    required
                  />
                </div>
              </div>

              <div className="user-message">
                <label className="details">Message</label>
                <textarea
                  name="message"
                  value={formData.message} // Fixed: was form.message
                  onChange={handleChange}
                  placeholder="How can I help you?"
                  rows="4"
                  required
                />
              </div>

              <button
                type="submit"
                className="bttn bttn-secondary"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
