// import { useState } from "react";
// import "./Navbar.css";
// import logo from "../../assets/logo.png";
// import { Link } from "react-router-dom";
// import ServicesDropdown from "./ServicesDropdown";
// import TeamFeedback from "../TeamFeedback/TeamFeedback";
// import { FaFacebookF, FaInstagram } from "react-icons/fa";
// import { FaBars } from "react-icons/fa";

// const Navbar = () => {
//   const [showFeedback, setShowFeedback] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <>
//       <nav className="navbar">
//         <div className="logo-container">
//           <img src={logo} alt="KAAM SET HAI Logo" className="logo-img" />
//           <span className="logo-text">KAAM SET HAI</span>
//         </div>

//         <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
//           <FaBars />
//         </button>

//         <ul className={`menu ${menuOpen ? "open" : ""}`}>
//           <li>
//             <Link to="/home" onClick={() => setMenuOpen(false)}>
//               Home
//             </Link>
//           </li>
//           <li className="relative">
//             <ServicesDropdown />
//           </li>

//           {/* ALWAYS VISIBLE */}
//           <li>
//             <Link to="/vendors" onClick={() => setMenuOpen(false)}>
//               Vendors
//             </Link>
//           </li>

//           <li>
//             <Link to="/book-service" onClick={() => setMenuOpen(false)}>
//               Book Your Service
//             </Link>
//           </li>

//           {/* FEEDBACK */}
//           <li>
//             <Link to="/feedback" onClick={() => setMenuOpen(false)}>
//               Feedback
//             </Link>
//           </li>

//           <li>
//             <Link to="/about" onClick={() => setMenuOpen(false)}>
//               About Us
//             </Link>
//           </li>
//         </ul>

//         {/* RIGHT ACTIONS */}
//         <div className="nav-actions">
//           <a
//             href="https://www.facebook.com/profile.php?id=61588051263665"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="social-icon facebook"
//           >
//             <FaFacebookF />
//           </a>

//           <a
//             href="https://www.facebook.com/profile.php?id=61588051263665"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="social-icon instagram"
//           >
//             <FaInstagram />
//           </a>

//           <button className="talk-btn">Login</button>
//         </div>
//       </nav>

//       {/* FEEDBACK MODAL */}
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
import { Link } from "react-router-dom";
import ServicesDropdown from "./ServicesDropdown";
import TeamFeedback from "../TeamFeedback/TeamFeedback";
import { FaFacebookF, FaInstagram, FaBars } from "react-icons/fa";

const Navbar = () => {
  const [showFeedback, setShowFeedback] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        {/* BRAND (logo + text) */}
        <div className="navbar-brand">
          <div className="logo-container">
            <img src={logo} alt="KAAM SET HAI Logo" className="logo-img" />
          </div>
          <span className="logo-text">KAAM SET HAI</span>
        </div>

        {/* TOGGLE (mobile only) */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <FaBars />
        </button>

        {/* MENU */}
        <ul className={`menu ${menuOpen ? "open" : ""}`}>
          <li>
            <Link to="/home" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
          </li>

          <li className="relative">
            <ServicesDropdown />
          </li>

          <li>
            <Link to="/vendors" onClick={() => setMenuOpen(false)}>
              Vendors
            </Link>
          </li>

          <li>
            <Link to="/book-service" onClick={() => setMenuOpen(false)}>
              Book Your Service
            </Link>
          </li>

          <li>
            <Link to="/feedback" onClick={() => setMenuOpen(false)}>
              Feedback
            </Link>
          </li>

          <li>
            <Link to="/about" onClick={() => setMenuOpen(false)}>
              About Us
            </Link>
          </li>
        </ul>

        {/* RIGHT ACTIONS (desktop only) */}
        <div className="nav-actions">
          <a
            href="https://www.facebook.com/profile.php?id=61588051263665"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon facebook"
          >
            <FaFacebookF />
          </a>

          <a
            href="https://www.facebook.com/profile.php?id=61588051263665"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon instagram"
          >
            <FaInstagram />
          </a>

          <button className="talk-btn">Login</button>
        </div>
      </nav>

      {/* FEEDBACK MODAL */}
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
