// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import "./App.css";

// import Navbar from "./components/Navbar/Navbar";
// import Home from "./pages/Home";
// import LandingPage from "./pages/LandingPage";
// import About from "./pages/About";

// const App = () => {
//   return (
//     <Router>
//       {/* NAVBAR – har page pe */}
//       <Navbar />

//       {/* ROUTES */}
//       <Routes>
//         <Route path="/" element={<LandingPage />} />
//         <Route path="/home" element={<Home />} />
//         <Route path="/about" element={<About />} />
//       </Routes>

//       {/* 🔥 FLOATING WHATSAPP ICON – GLOBAL */}
//       <a
//         href="https://wa.me/923218811400"
//         target="_blank"
//         rel="noopener noreferrer"
//         className="whatsapp-float"
//       >
//         <img src="/whatsapp.svg" alt="WhatsApp" className="whatsapp-icon" />
//       </a>
//     </Router>
//   );
// };

// export default App;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import LandingPage from "./pages/LandingPage";
import About from "./pages/About";
import Vendors from "./pages/Vendors";
import BookService from "./pages/BookingPage";
import Feedback from "./pages/Feedback";
import ACservice from "./pages/ACservice";
import SolarService from "./pages/SolarService";
// POLICY PAGES
import PrivacyPolicy from "./pages/Policies/PrivacyPolicy";
import TermsConditions from "./pages/Policies/TermsConditions";
import RefundCancellation from "./pages/Policies/RefundCancellation";
import ServicePolicy from "./pages/Policies/ServicePolicy";
import Disclaimer from "./pages/Policies/Disclaimer";
import VendorPolicy from "./pages/Policies/VendorPolicy";
import ContactSupport from "./pages/Policies/ContactSupport";

const App = () => {
  return (
    <Router basename="/kaamsethai/">
      <Navbar />

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<LandingPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/vendors" element={<Vendors />} />
        <Route path="/book-service" element={<BookService />} />
        <Route path="/feedback" element={<Feedback />} />
        {/* <Route path="/feedback" element={<Feedback />} /> */}
        <Route path="/ac-service" element={<ACservice />} />
        <Route path="/solar-service" element={<SolarService />} />


        
        {/* POLICY ROUTES */}
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-conditions" element={<TermsConditions />} />
        <Route path="/refund-cancellation" element={<RefundCancellation />} />
        <Route path="/service-policy" element={<ServicePolicy />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="/vendor-policy" element={<VendorPolicy />} />
        <Route path="/contact-support" element={<ContactSupport />} />
      </Routes>

      <a
        href="https://wa.me/923218811400"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
      >
        <img
          src={`${import.meta.env.BASE_URL}whatsapp.svg`}
          alt="WhatsApp"
          className="whatsapp-icon"
        />
      </a>
    </Router>
  );
};

export default App;
