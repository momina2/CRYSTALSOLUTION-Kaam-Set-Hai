import { useState } from "react";
import { ChevronDown, MousePointer, Wrench, Sun, Car } from "lucide-react";

const services = [
  {
    title: "AC Service & Maintenance",
    desc: "Installation, repair & AC servicing",
    Icon: Wrench,
  },
  {
    title: "Solar Service & Maintenance",
    desc: "Solar panels inspection & repair",
    Icon: Sun,
  },
  {
    title: "Vehicle Service & Maintenance",
    desc: "Car & bike servicing solutions",
    Icon: Car,
  },
];

const ServicesDropdown = () => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="services-dropdown"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Trigger */}
      <button className="services-trigger">
        Services
        <ChevronDown size={16} className={`chevron ${open ? "rotate" : ""}`} />
      </button>

      {/* Dropdown */}
      <div className={`dropdown-panel ${open ? "show" : ""}`}>
        <div className="dropdown-grid">
          {/* LEFT */}
          <div className="dropdown-left">
            <MousePointer size={32} />
            <h4>Dedicated Support</h4>
            <p>24/7 expert assistance for all your service needs.</p>
          </div>

          {/* RIGHT */}
          <div className="dropdown-right">
            {services.map((service) => (
              <div className="dropdown-item" key={service.title}>
                <service.Icon size={20} />
                <div>
                  <h5>{service.title}</h5>
                  <span>{service.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dropdown-footer">View All Services →</div>
      </div>
    </div>
  );
};

export default ServicesDropdown;
