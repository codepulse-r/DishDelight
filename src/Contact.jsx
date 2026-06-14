import React, { useState } from "react";
import "./Contact.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_lh5e93d",     
        "template_ztaae9n",     
        formData,               
        "nqwOBEyDdn0Ns_LSV"     
      )
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Message Sent!",
          text: "We'll get back to you shortly.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Failed to send message: " + error.text,
        });
      });
  };

  return (
    <div className="contact-page-wrapper">
      
      {/* HEADER */}
      <div className="contact-header">
        <div className="contact-title-container">
          <div className="contact-user-icon">
            <i className="far fa-user"></i>
          </div>
          <h1 className="contact-title-text">Contact Us</h1>
          <div className="contact-user-icon">
            <i className="far fa-user"></i>
          </div>
        </div>
        <p className="contact-subtitle">We're here to help! Reach out to us anytime.</p>
      </div>

      {/* TWO-COLUMN LAYOUT */}
      <div className="contact-layout-grid">
        
        {/* LEFT COLUMN: GET IN TOUCH */}
        <div className="get-in-touch-card">
          <div>
            <h2>Get In Touch</h2>
            <p>Have a question or feedback? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
          </div>

          <div className="contact-info-list">
            
            <div className="contact-info-row">
              <div className="contact-info-icon icon-pink">
                <i className="far fa-envelope"></i>
              </div>
              <div className="contact-info-text">
                <span className="contact-info-label text-pink">Email</span>
                <span className="contact-info-value">prudhvisankar46@gmail.com</span>
              </div>
            </div>

            <div className="contact-info-row">
              <div className="contact-info-icon icon-green">
                <i className="fas fa-phone-alt"></i>
              </div>
              <div className="contact-info-text">
                <span className="contact-info-label text-green">Phone</span>
                <span className="contact-info-value">+91 6303470328</span>
              </div>
            </div>

            <div className="contact-info-row">
              <div className="contact-info-icon icon-orange">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div className="contact-info-text">
                <span className="contact-info-label text-orange">Address</span>
                <span className="contact-info-value">123 E-commerce Street,<br/>Cyberabad, Hyderabad</span>
              </div>
            </div>

            <div className="contact-info-row">
              <div className="contact-info-icon icon-blue">
                <i className="far fa-clock"></i>
              </div>
              <div className="contact-info-text">
                <span className="contact-info-label text-blue">Business Hours</span>
                <span className="contact-info-value">Mon–Sat: 9:00 AM – 6:00 PM<br/>Sunday: Closed</span>
              </div>
            </div>

          </div>

          <div className="time-card">
            <div className="time-card-icon">
              <i className="fas fa-headset"></i>
            </div>
            <div className="time-card-text">
              <h4>We value your time</h4>
              <p>Our team typically responds within 24 hours.</p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: FORM */}
        <div className="send-message-card">
          <div className="form-header">
            <div className="form-header-icon">
              <i className="far fa-paper-plane"></i>
            </div>
            <div className="form-header-text">
              <h2>Send Us a Message</h2>
              <p>Fill out the form below and we'll get back to you.</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            
            <div className="input-group">
              <label>Your Name</label>
              <div className="input-wrapper">
                <i className="far fa-user"></i>
                <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
              </div>
            </div>

            <div className="input-group">
              <label>Your Email</label>
              <div className="input-wrapper">
                <i className="far fa-envelope"></i>
                <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required />
              </div>
            </div>

            <div className="input-group">
              <label>Subject</label>
              <div className="input-wrapper">
                <i className="far fa-file-alt"></i>
                <input type="text" name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} required />
              </div>
            </div>

            <div className="input-group">
              <label>Message</label>
              <div className="input-wrapper textarea">
                <i className="far fa-comment-dots"></i>
                <textarea name="message" placeholder="Type your message here..." value={formData.message} onChange={handleChange} required></textarea>
              </div>
            </div>

            <button type="submit" className="submit-btn">
              <i className="far fa-paper-plane"></i> Send Message
            </button>

          </form>
        </div>

      </div>
    </div>
  );
}

export default Contact;
