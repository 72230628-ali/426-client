import React, { useState } from "react";
import "../styles/Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact form submitted:", form);
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

 return (
  <>
    {/* MenStyle Info Field */}
    <div className="contact-info-bar">
      <div className="info-item">
        📍 Location: Beirut, Lebanon
      </div>
      <div className="info-item">
        📞 Phone: +961 81 895 441
      </div>
      <div className="info-item">
       ✉️ Email: menstyle.store@gmail.com
      </div>
      <div className="info-item">
        🕒 Hours: 10:00 AM – 10:00 PM
      </div>
    </div>

    {/* Contact Form */}
    <section className="contact">
      <div className="contact-card">
        <h2>Contact Us</h2>
        <p>
          If you have any questions about MenStyle, Don't hesitate to contact us.
        </p>

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-row">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Your name"
            />
          </div>

          <div className="form-row">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
            />
          </div>

          <div className="form-row">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              required
              placeholder="Write your message here..."
            />
          </div>

          <button type="submit" className="btn-primary contact-btn">
            Send Message
          </button>

          {sent && <p className="contact-success">Thanks! Your message was sent.</p>}
        </form>
      </div>
    </section>
  </>
);
}
export default Contact;