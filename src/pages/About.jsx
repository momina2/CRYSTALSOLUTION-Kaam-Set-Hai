import React from "react";
import "./About.css";
import "../components/Footer/Footer.jsx";

const About = () => {
  return (
    <div className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>About Kaam Set Hai</h1>
          <p>
            Reliable home & maintenance services — delivered by skilled
            professionals you can trust.
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section className="about-section">
        <div className="about-container">
          <h2>Who We Are</h2>
          <p>
            <strong>Kaam Set Hai</strong> is a service platform built to make
            everyday maintenance simple, fast, and stress-free. Whether it’s AC
            servicing, solar system maintenance, or vehicle repair — we connect
            customers with verified, experienced vendors who get the job done
            right.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="about-section light">
        <div className="about-container">
          <h2>What We Do</h2>

          <div className="about-cards">
            <div className="about-card">
              <h3>AC Service & Maintenance</h3>
              <p>
                Installation, repair, gas refill, and regular AC maintenance by
                trained technicians.
              </p>
            </div>

            <div className="about-card">
              <h3>Solar Service & Maintenance</h3>
              <p>
                Complete solar system inspection, cleaning, fault fixing, and
                performance optimization.
              </p>
            </div>

            <div className="about-card">
              <h3>Vehicle Service & Maintenance</h3>
              <p>
                Car & bike servicing, diagnostics, and repair solutions with
                reliable mechanics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="about-section">
        <div className="about-container">
          <h2>Why Choose Us</h2>

          <ul className="about-list">
            <li>✔ Verified & experienced service providers</li>
            <li>✔ Transparent pricing with no hidden charges</li>
            <li>✔ Fast response & on-time service</li>
            <li>✔ Customer satisfaction is our priority</li>
            <li>✔ Easy booking & WhatsApp support</li>
          </ul>
        </div>
      </section>

      {/* MISSION */}
      <section className="about-section dark">
        <div className="about-container">
          <h2>Our Mission</h2>
          <p>
            Our mission is simple — to create a trusted platform where customers
            can find reliable services easily, and skilled vendors can grow
            their business with confidence.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <h2>Need a Reliable Service?</h2>
        <p>Book a service today or contact us on WhatsApp.</p>
        <button>Get Started</button>
      </section>
    </div>

  );
};

export default About;
