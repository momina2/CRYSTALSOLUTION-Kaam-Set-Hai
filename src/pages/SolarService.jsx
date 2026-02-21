// import "./solarservice.css";
// import Contact from "../components/Contact/Contact";
// import Footer from "../components/Footer/Footer";
// import WorkingProcess from "../components/WorkingProcess/WorkingProcess";
// import HeroCarousel from "../components/HeroCarousel/HeroCarousel";
// import solarimg from "../assets/solar-installation.png";
// import Marquee from "../components/Marquee/Marquee";
// import Pricing from "../components/Pricing/Pricing";
// import {
//   FaSolarPanel,
//   FaBatteryFull,
//   FaSyncAlt,
//   FaBolt,
//   FaIndustry,
// } from "react-icons/fa";

// const SolarService = () => {
//   const slides = [
//     {
//       title: "Solar Services",
//       desc: (
//         <div className="solar-services-text">
//           <p>We provide the following solar services:</p>

//           <ul>
//             <li>solar Installation</li>
//             <li>solar Repair & Maintenance</li>
//             <li>General Service</li>
//             <li>Normal Service</li>
//             <li>Gas Refilling</li>
//           </ul>
//         </div>
//       ),
//       image: solarimg,
//     },
//   ];

//   const solarPricing = [
//     { name: "Solar Service (Per Plate)", price: "Rs. 75" },
//     { name: "Minimum 30 Plates Service", price: "Rs. 2,000" },
//     { name: "Additional Plates (Above 30)", price: "Rs. 75 / plate" },
//     { name: "Inverter Repair", price: "After Inspection" },
//     { name: "Visit Charges", price: "Rs. 1,000" },
//     { name: "System Size Reference", price: "1–3 kW System" },
//   ];
//   return (
//     <>
//       {/* HERO */}
//       <HeroCarousel slides={slides} />

//       <Marquee />
//       {/* SERVICES */}
//       <section className="solar-section">
//         <h2>Solar Installations</h2>
//         <div className="solar-grid">
//           <div className="solar-card">
//             <h3>
//               <FaSolarPanel className="solar-icon" />
//               On Grid
//             </h3>
//             <p>
//               Grid-connected solar systems that operate directly with utility
//               power, reducing electricity bills while ensuring seamless energy
//               availability.
//             </p>
//           </div>

//           <div className="solar-card">
//             <h3>
//               <FaBatteryFull className="solar-icon" />
//               Off Grid
//             </h3>
//             <p>
//               Independent solar solutions with battery backup, ideal for areas
//               without grid access and ensuring uninterrupted power supply.
//             </p>
//           </div>

//           <div className="solar-card">
//             <h3>
//               <FaSyncAlt className="solar-icon" />
//               Hybrid
//             </h3>
//             <p>
//               A combination of grid and battery-based systems that maximize
//               solar usage while providing backup during power outages.
//             </p>
//           </div>

//           <div className="solar-card">
//             <h3>
//               <FaBolt className="solar-icon" />
//               Single Phase
//             </h3>
//             <p>
//               Suitable for homes and small offices, offering efficient power
//               distribution with cost-effective solar integration.
//             </p>
//           </div>

//           <div className="solar-card">
//             <h3>
//               <FaIndustry className="solar-icon" />
//               Three Phase
//             </h3>
//             <p>
//               Designed for commercial and industrial setups, supporting heavy
//               loads with balanced power and high performance.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* PROCESS */}
//       <WorkingProcess title="Our Solar Service Process" />

//       {/* PRICING */}
//       <Pricing
//         title="Solar Service Pricing"
//         subtitle="Reliable solar maintenance charges"
//         items={solarPricing}
//         buttonText="Book Solar Service"
//         buttonLink="/book-service?type=solar"
//       />

//       {/* CONTACT */}
//       <Contact />

//       {/* FOOTER */}
//       <Footer />
//     </>
//   );
// };

// export default SolarService;


import "./solarservice.css";
import Contact from "../components/Contact/Contact";
import Footer from "../components/Footer/Footer";
import WorkingProcess from "../components/WorkingProcess/WorkingProcess";
import HeroCarousel from "../components/HeroCarousel/HeroCarousel";
import solarimg from "../assets/solar-installation.png";
import Marquee from "../components/Marquee/Marquee";
import Pricing from "../components/Pricing/Pricing";
import {
  FaSolarPanel,
  FaBatteryFull,
  FaSyncAlt,
  FaBolt,
  FaIndustry,
} from "react-icons/fa";

const SolarService = () => {
  const slides = [
    {
      title: "Solar Services",
      desc: (
        <div className="solar-services-text">
          <p>We provide the following solar services:</p>
          <ul>
            <li>Solar Installation</li>
            <li>Solar Repair & Maintenance</li>
            <li>General Service</li>
            <li>Normal Service</li>
            <li>System Inspection</li>
          </ul>
        </div>
      ),
      image: solarimg,
    },
  ];

  const solarPricing = [
    { name: "Solar Service (Per Plate)", price: "Rs. 75" },
    { name: "Minimum 30 Plates Service", price: "Rs. 2,000" },
    { name: "Additional Plates (Above 30)", price: "Rs. 75 / plate" },
    { name: "Inverter Repair", price: "After Inspection" },
    { name: "Visit Charges", price: "Rs. 1,000" },
    { name: "System Size Reference", price: "1–3 kW System" },
  ];

  return (
    <>
      {/* HERO */}
      <HeroCarousel slides={slides} />

      <Marquee />

      {/* PRICING + INSTALLATIONS (SIDE BY SIDE) */}
      <section className="solar-dual-section">
        {/* LEFT — PRICING */}
        <div className="solar-pricing-col">
          <Pricing
            title="Solar Service Pricing"
            subtitle="Reliable & transparent solar maintenance charges"
            items={solarPricing}
            buttonText="Book Solar Service"
            buttonLink="/book-service?type=solar"
          />
        </div>

        {/* RIGHT — INSTALLATIONS */}
        <div className="solar-installations-col">
          <h2>Solar Installations</h2>

          <div className="solar-grid">
            <div className="solar-card">
              <h3>
                <FaSolarPanel className="solar-icon" />
                On Grid
              </h3>
              <p>
                Grid-connected solar systems reducing electricity bills while
                ensuring seamless energy availability.
              </p>
            </div>

            <div className="solar-card">
              <h3>
                <FaBatteryFull className="solar-icon" />
                Off Grid
              </h3>
              <p>
                Independent systems with battery backup, ideal for areas
                without grid access.
              </p>
            </div>

            <div className="solar-card">
              <h3>
                <FaSyncAlt className="solar-icon" />
                Hybrid
              </h3>
              <p>
                Smart combination of grid and battery-based solar systems.
              </p>
            </div>

            <div className="solar-card">
              <h3>
                <FaBolt className="solar-icon" />
                Single Phase
              </h3>
              <p>
                Best for homes and small offices with efficient solar usage.
              </p>
            </div>

            <div className="solar-card">
              <h3>
                <FaIndustry className="solar-icon" />
                Three Phase
              </h3>
              <p>
                Designed for commercial & industrial high-load requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <WorkingProcess title="Our Solar Service Process" />

      {/* CONTACT */}
      <Contact />

      {/* FOOTER */}
      <Footer />
    </>
  );
};

export default SolarService;