import "./ACservice.css";
import Contact from "../components/Contact/Contact";
import Footer from "../components/Footer/Footer";
import WorkingProcess from "../components/WorkingProcess/WorkingProcess";
import HeroCarousel from "../components/HeroCarousel/HeroCarousel";
import ACimg from "../assets/ac-installation.png";
import Marquee from "../components/Marquee/Marquee";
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

  return (
    <>
      {/* HERO */}
      <HeroCarousel slides={slides} />

      <Marquee />
      {/* SERVICES */}
      <section className="ac-section">
        <h2>AC Installations</h2>

        {/* <div className="ac-grid">
          <div className="ac-card">
            <h3>On Grid</h3>
            <p>
              Professional installation of split, inverter & commercial AC units
              with proper setup and testing.
            </p>
          </div>

          <div className="ac-card">
            <h3>Off Grid</h3>
            <p>
              Quick diagnosis and repair for cooling issues, gas leakage,
              compressor faults & wiring problems.
            </p>
          </div>

          <div className="ac-card">
            <h3>Hybrid</h3>
            <p>
              Routine maintenance to improve performance, reduce power
              consumption & extend AC lifespan.
            </p>
          </div>

          <div className="ac-card">
            <h3>Single Phase</h3>
            <p>
              Accurate gas refilling with pressure testing for optimal cooling
              efficiency.
            </p>
          </div>
          <div className="ac-card">
            <h3>Three Phase</h3>
            <p>
              Accurate gas refilling with pressure testing for optimal cooling
              efficiency.
            </p>
          </div>
        </div> */}
        <div className="ac-grid">
          <div className="ac-card">
            <h3>
              <FaSolarPanel className="ac-icon" />
              On Grid
            </h3>
            <p>
              Grid-connected solar systems that operate directly with utility
              power, reducing electricity bills while ensuring seamless energy
              availability.
            </p>
          </div>

          <div className="ac-card">
            <h3>
              <FaBatteryFull className="ac-icon" />
              Off Grid
            </h3>
            <p>
              Independent solar solutions with battery backup, ideal for areas
              without grid access and ensuring uninterrupted power supply.
            </p>
          </div>

          <div className="ac-card">
            <h3>
              <FaSyncAlt className="ac-icon" />
              Hybrid
            </h3>
            <p>
              A combination of grid and battery-based systems that maximize
              solar usage while providing backup during power outages.
            </p>
          </div>

          <div className="ac-card">
            <h3>
              <FaBolt className="ac-icon" />
              Single Phase
            </h3>
            <p>
              Suitable for homes and small offices, offering efficient power
              distribution with cost-effective solar integration.
            </p>
          </div>

          <div className="ac-card">
            <h3>
              <FaIndustry className="ac-icon" />
              Three Phase
            </h3>
            <p>
              Designed for commercial and industrial setups, supporting heavy
              loads with balanced power and high performance.
            </p>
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
