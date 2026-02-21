import "./ACservice.css";
import Contact from "../components/Contact/Contact";
import Footer from "../components/Footer/Footer";
import WorkingProcess from "../components/WorkingProcess/WorkingProcess";
import HeroCarousel from "../components/HeroCarousel/HeroCarousel";
import ACimg from "../assets/ac-installation.png";
import Marquee from "../components/Marquee/Marquee";
import Pricing from "../components/Pricing/Pricing";
import {
  FaSolarPanel,
  FaBatteryFull,
  FaSyncAlt,
  FaBolt,
  FaIndustry,
} from "react-icons/fa";

const ACservice = () => {
  const slides = [
    {
      title: "AC Services",
      desc: (
        <div className="ac-services-text">
          {/* <h2>AC Services</h2> */}
          <p>We provide the following AC services:</p>

          <ul>
            <li>AC Installation</li>
            <li>AC Repair & Maintenance</li>
            <li>General Service</li>
            <li>Normal Service</li>
            <li>Gas Refilling</li>
          </ul>
        </div>
      ),
      image: ACimg,
    },
  ];

  const acPricing = [
    { name: "AC Installation", price: "Rs. 2,500" },
    { name: "General Service", price: "Rs. 2,500" },
    { name: "Normal Service", price: "Rs. 1,500" },
    { name: "Repair (Indoor / Outdoor)", price: "After Inspection" },
    { name: "PCB Card (Kit)", price: "Rs. 8,000" },
    { name: "Leakage Repair", price: "Rs. 6,000" },
    { name: "Gas Refilling", price: "Rs. 8,000" },
    { name: "Visit Charges", price: "Rs. 1,000" },
  ];

  return (
    <>
      {/* HERO */}
      <HeroCarousel slides={slides} />

      <Marquee />
      {/* SERVICES */}
      {/* PRICING + INSTALLATIONS (SIDE BY SIDE) */}
      <section className="ac-dual-section">
        {/* LEFT COLUMN — PRICING */}
        <div className="ac-pricing-col">
          <Pricing
            title="AC Service Pricing"
            subtitle="Affordable & transparent AC service charges"
            items={acPricing}
            buttonText="Book AC Service"
            buttonLink="/book-service?type=ac"
          />
        </div>

        {/* RIGHT COLUMN — INSTALLATIONS */}
        <div className="ac-installations-col">
          <h2>AC Installations</h2>

          <div className="ac-grid">
            <div className="ac-card">
              <h3>
                <FaSolarPanel className="ac-icon" />
                On Grid
              </h3>
              <p>
                Grid-connected systems ensuring seamless energy availability
                with reduced electricity bills.
              </p>
            </div>

            <div className="ac-card">
              <h3>
                <FaBatteryFull className="ac-icon" />
                Off Grid
              </h3>
              <p>
                Independent solutions with battery backup for uninterrupted
                power.
              </p>
            </div>

            <div className="ac-card">
              <h3>
                <FaSyncAlt className="ac-icon" />
                Hybrid
              </h3>
              <p>Smart combination of grid and battery-based systems.</p>
            </div>

            <div className="ac-card">
              <h3>
                <FaBolt className="ac-icon" />
                Single Phase
              </h3>
              <p>Ideal for homes & small offices with efficient power usage.</p>
            </div>

            <div className="ac-card">
              <h3>
                <FaIndustry className="ac-icon" />
                Three Phase
              </h3>
              <p>Designed for commercial & industrial heavy loads.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <WorkingProcess title="Our AC Service Process" />

      {/* CONTACT */}
      <Contact />

      {/* FOOTER */}
      <Footer />
    </>
  );
};

export default ACservice;
