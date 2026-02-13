import React from "react";
import "./OurValues.css";
import { Users, ShieldCheck, Handshake, BookOpen } from "lucide-react";

const OurValues = () => {
  const values = [
    {
      title: "Trusted Services",
      desc: "We connect users with verified and reliable service providers they can trust.",
      icon: <ShieldCheck size={28} />,
      highlight: true,
    },
    {
      title: "Customer First",
      desc: "Customer satisfaction is our top priority in every service we offer.",
      icon: <Users size={28} />,
    },
    {
      title: "Fair Collaboration",
      desc: "We promote transparent and fair collaboration between customers and vendors.",
      icon: <Handshake size={28} />,
    },
    {
      title: "Quality & Growth",
      desc: "We continuously improve service quality and help vendors grow their skills.",
      icon: <BookOpen size={28} />,
    },
  ];

  return (
    <section className="values-section">
      <div className="values-left">
        <h2>Our Values</h2>
        <p>
          Our values guide everything we do. They shape our interactions,
          decisions, and the way we build long-term trust with our community.
        </p>
      </div>

      <div className="values-grid">
        {values.map((item, i) => (
          <div
            key={i}
            className={`value-card ${item.highlight ? "highlight" : ""}`}
          >
            <div className="icon">{item.icon}</div>
            <p className="desc">{item.desc}</p>
            <h4>{item.title}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurValues;
