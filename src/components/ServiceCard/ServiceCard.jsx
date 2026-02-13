import "./ServiceCard.css";

const ServiceCard = ({ title, icon }) => {
  return (
    <div className="service-card">
      <div className="card-top">
        <div className="icon-wrap">
          <img src={icon} alt={title} />
        </div>
        <span className="green-bar"></span>
      </div>

      <h3>{title}</h3>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.
      </p>

      <a href="#">
        Learn more <span>→</span>
      </a>
    </div>
  );
};

export default ServiceCard;
