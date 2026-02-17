import "./Footer.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-left">
          <h3>Kaam Set Hai.</h3>
          <p>
            Creative services crafting, cleaning, repair, and installation
            experiences.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <h4>Pages</h4>
            <ul>
              <li>Home</li>
              <li>Services</li>
              <li>Projects</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4>Policies</h4>
            <ul>
              <li>
                <Link to="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms-conditions">Terms & Conditions</Link>
              </li>
              <li>
                <Link to="/refund-cancellation">Refund & Cancellation</Link>
              </li>
              <li>
                <Link to="/service-policy">Service Policy</Link>
              </li>
              <li>
                <Link to="/disclaimer">Disclaimer</Link>
              </li>
              <li>
                <Link to="/vendor-policy">Vendor Policy</Link>
              </li>
              <li>
                <Link to="/contact-support">Contact / Support</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Social</h4>
            <ul>
              <li>LinkedIn</li>
              <li>Dribbble</li>
              <li>Facebook</li>
              <li>Instagram</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 Kaam Set Hai. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
