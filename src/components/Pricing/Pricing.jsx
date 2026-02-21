import "./Pricing.css";
import { useNavigate } from "react-router-dom";

const Pricing = ({
  title,
  subtitle,
  items,
  showButton = true,
  buttonText = "Book Now",
  buttonLink = "/book-service",
}) => {
  const navigate = useNavigate();

  return (
    <section className="pricing-section">
      <h2>{title}</h2>

      {subtitle && <p className="pricing-subtitle">{subtitle}</p>}

      <div className="pricing-card">
        {items.map((item, index) => (
          <div className="price-row" key={index}>
            <span className="service-name">{item.name}</span>
            <span className="service-price">{item.price}</span>
          </div>
        ))}

        {/* BOOK NOW BUTTON */}
        {showButton && (
          <div className="pricing-action">
            <button
              className="pricing-btn"
              onClick={() => navigate(buttonLink)}
            >
              {buttonText}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Pricing;