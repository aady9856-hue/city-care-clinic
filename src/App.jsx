import React, { useState } from "react";
import "./App.css";

const SERVICES = [
  {
    title: "General Consultation",
    desc: "Routine health checkups, fever, blood pressure, and diabetes management.",
    time: "15–20 mins",
  },
  {
    title: "Dental & Root Canal Care",
    desc: "Painless tooth extraction, scaling, teeth whitening, and cavity fillings.",
    time: "30–45 mins",
  },
  {
    title: "Lab & Diagnostic Tests",
    desc: "Same-day blood tests, ECG, and preventive full-body health packages.",
    time: "Reports in 4 hrs",
  },
];

const REVIEWS = [
  {
    name: "Rohan Patel",
    text: "Very clean clinic in Navrangpura. Booked via WhatsApp and didn't have to wait in a long queue.",
  },
  {
    name: "Sneha Shah",
    text: "Doctor explained everything clearly and treatment charges were very transparent.",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "General Consultation",
    date: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBooking = (e) => {
    e.preventDefault();
    const clinicWhatsApp = "917383517967"; // Client ka WhatsApp number yahan dalen
    const message = `Hello City Care Clinic, I want to book an appointment.%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Service:* ${formData.service}%0A*Preferred Date:* ${formData.date}`;
    window.open(`https://wa.me/${clinicWhatsApp}?text=${message}`, "_blank");
  };

  return (
    <div className="app">
      {/* Navbar */}
      <header className="navbar">
        <div className="container nav-content">
          <a href="#home" className="logo">
            City Care <span>Clinic</span>
          </a>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            ☰
          </button>

          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#reviews" onClick={() => setMenuOpen(false)}>Reviews</a>
            <a href="#book" className="btn-nav" onClick={() => setMenuOpen(false)}>
              Book Appointment
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container hero-grid">
          <div>
            <span className="badge">Trusted Healthcare in Ahmedabad</span>
            <h1>Modern, Caring Medical & Dental Checkups</h1>
            <p>
              Skip long waiting lines. Book your appointment online in 30 seconds
              with experienced doctors and transparent pricing.
            </p>
            <div className="hero-actions">
              <a href="#book" className="btn-primary">Book via WhatsApp</a>
              <a href="#services" className="btn-secondary">View Services</a>
            </div>
          </div>

          <div className="hero-card">
            <h3>Clinic Timings</h3>
            <p><strong>Mon – Sat:</strong> 9:30 AM – 1:30 PM & 5:00 PM – 9:00 PM</p>
            <p><strong>Sunday:</strong> 10:00 AM – 1:00 PM (Emergency Only)</p>
            <hr />
            <p><strong>Location:</strong> CG Road, Navrangpura, Ahmedabad</p>
            <p><strong>Helpline:</strong> +91 73835 17967</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section">
        <div className="container">
          <h2 className="section-title">Our Core Services</h2>
          <div className="cards-grid">
            {SERVICES.map((item, idx) => (
              <div key={idx} className="card">
                <span className="tag">{item.time}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section bg-light">
        <div className="container about-box">
          <div>
            <h2 className="section-title">Why Patients Choose Us</h2>
            <ul className="checklist">
              <li>10+ Years of clinical experience in family & dental care</li>
              <li>Digital prescriptions and same-day diagnostic reports</li>
              <li>Zero-wait online slot booking via WhatsApp</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="section">
        <div className="container">
          <h2 className="section-title">Patient Feedback</h2>
          <div className="cards-grid">
            {REVIEWS.map((rev, idx) => (
              <div key={idx} className="card review-card">
                <p>"{rev.text}"</p>
                <strong>— {rev.name}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Form */}
      <section id="book" className="section bg-light">
        <div className="container form-wrapper">
          <h2 className="section-title">Book an Appointment</h2>
          <form className="booking-form" onSubmit={handleBooking}>
            <input
              type="text"
              name="name"
              placeholder="Patient Full Name"
              required
              value={formData.name}
              onChange={handleChange}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Mobile Number (10 digits)"
              required
              value={formData.phone}
              onChange={handleChange}
            />
            <select name="service" value={formData.service} onChange={handleChange}>
              {SERVICES.map((s, i) => (
                <option key={i} value={s.title}>{s.title}</option>
              ))}
            </select>
            <input
              type="date"
              name="date"
              required
              value={formData.date}
              onChange={handleChange}
            />
            <button type="submit" className="btn-primary full-width">
              Confirm on WhatsApp
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© 2026 City Care Clinic, Ahmedabad. Built by Aditya Vaishnav.</p>
        </div>
      </footer>
    </div>
  );
}