// import { useState } from "react";
// import "./Navbar.css";
// import logo from "../../assets/logo.png";
// import { Link } from "react-router-dom";
// import ServicesDropdown from "./ServicesDropdown";
// import TeamFeedback from "../TeamFeedback/TeamFeedback";

// const Navbar = () => {
//   // const location = useLocation();
//   const [showFeedback, setShowFeedback] = useState(false);

//   // const handleVendorClick = () => {
//   //   if (location.pathname === "/") {
//   //     document.getElementById("vendor")?.scrollIntoView({ behavior: "smooth" });
//   //   }
//   // };

//   return (
//     <>
//       <nav className="navbar">
//         <div className="logo-container">
//           <img src={logo} alt="KAAM SET HAI Logo" className="logo-img" />
//           <span className="logo-text">KAAM SET HAI</span>
//         </div>

//         <ul className="menu">
//           <li>
//             <Link to="/home">Home</Link>
//           </li>

//           {/* SERVICES DROPDOWN */}
//           <li className="relative">
//             <ServicesDropdown />
//           </li>

//           <li
//             onClick={() => {
//               const section = document.getElementById("vendors");
//               section?.scrollIntoView({ behavior: "smooth" });
//             }}
//           >
//             Vendors
//           </li>

//           {/* 🔥 FEEDBACK POPUP TRIGGER */}
//           <li>
//             <span className="menu-link" onClick={() => setShowFeedback(true)}>
//               Feedback
//             </span>
//           </li>

//           <li>
//             <Link to="/about">About Us</Link>
//           </li>
//           <li
//             onClick={() => {
//               const section = document.getElementById("booking");
//               section?.scrollIntoView({ behavior: "smooth" });
//             }}
//           >
//             Book Your Service
//           </li>
//         </ul>

//         <button className="talk-btn">Login</button>
//       </nav>

//       {/* ===== FEEDBACK MODAL ===== */}
//       {showFeedback && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <TeamFeedback onClose={() => setShowFeedback(false)} />
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Navbar;


import { useState } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import { Link, useLocation } from "react-router-dom";
import ServicesDropdown from "./ServicesDropdown";
import TeamFeedback from "../TeamFeedback/TeamFeedback";

const Navbar = () => {
  const [showFeedback, setShowFeedback] = useState(false);
  const location = useLocation();

  return (
    <>
      <nav className="navbar">
        <div className="logo-container">
          <img src={logo} alt="KAAM SET HAI Logo" className="logo-img" />
          <span className="logo-text">KAAM SET HAI</span>
        </div>

        <ul className="menu">
          <li>
            <Link to="/home">Home</Link>
          </li>

          {/* SERVICES DROPDOWN */}
          <li className="relative">
            <ServicesDropdown />
          </li>

          {/* 👇 SHOW ONLY ON HOME PAGE */}
          {location.pathname === "/home" && (
            <>
              <li
                onClick={() => {
                  const section = document.getElementById("vendors");
                  section?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Vendors
              </li>

              <li
                onClick={() => {
                  const section = document.getElementById("booking");
                  section?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Book Your Service
              </li>
            </>
          )}

          {/* FEEDBACK */}
          <li>
            <span className="menu-link" onClick={() => setShowFeedback(true)}>
              Feedback
            </span>
          </li>

          <li>
            <Link to="/about">About Us</Link>
          </li>
        </ul>

        <button className="talk-btn">Login</button>
      </nav>

      {/* ===== FEEDBACK MODAL ===== */}
      {showFeedback && (
        <div className="modal-overlay">
          <div className="modal-content">
            <TeamFeedback onClose={() => setShowFeedback(false)} />
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
