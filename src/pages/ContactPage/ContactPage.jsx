import emailjs from "emailjs-com";
import { useState } from "react";
import "./contact-page.css";
import { NavLink } from "react-router";
import Products from "../Products/Products";

export default function ContactPage() {
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_248vvxb",
        "template_m1hfcl6",
        e.target,
        "Y2oktYdMFhwEhWryt"
      )
      .then(
        () => setStatus(alert("Message sent. Thank you for reaching out!")),
        e.target.reset(),
        () => setStatus(alert("There seems to be a problem! try again later."))
      );
  };

  return (
    <div className="contact-page-wrapper">
      <div className="contact">
        <div className="large-logo">
          <img src={`${import.meta.env.BASE_URL}large-logo.png`} alt="Shop Express Logo" />
        </div>

        <div className="contact-page">
          <h2 id="contact-title">CONTACT CUSTOMER SERVICE</h2>

          <form className="contact-form" onSubmit={sendEmail}>
            <div className="input-container">
              <label htmlFor="contact-name">Name:</label>
              <input id="contact-name" placeholder="Enter your name" name="name" type="text" required />
            </div>

            <div className="input-container">
              <label htmlFor="contact-email">Email:</label>
              <input id="contact-email" placeholder="Enter your email" name="email" type="email" required />
            </div>

            <div className="input-container">
              <label htmlFor="contact-message">Message:</label>
              <textarea
                id="contact-message"
                placeholder="What do you want to say?"
                name="message"
                rows="5"
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">Send Message</button>

            <NavLink to="/" className="back-link">
              <button type="button" className="back-btn">Go Back</button>
            </NavLink>
          </form>

          {status && <p className="status-msg">{status}</p>}
        </div>
      </div>

      <Products />
    </div>
  );
}
