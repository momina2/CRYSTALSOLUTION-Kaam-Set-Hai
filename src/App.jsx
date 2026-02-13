import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home";
import LandingPage from "./pages/LandingPage";
import About from "./pages/About";


const App = () => {
  return (
    <Router>
      {/* NAVBAR – har page pe */}
      <Navbar />

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>

      {/* 🔥 FLOATING WHATSAPP ICON – GLOBAL */}
      <a
        href="https://wa.me/923218811400"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
      >
        <img src="/whatsapp.svg" alt="WhatsApp" className="whatsapp-icon" />
      </a>
    </Router>
  );
};

export default App;
