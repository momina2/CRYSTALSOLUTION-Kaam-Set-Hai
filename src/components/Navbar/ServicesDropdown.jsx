// import { useState } from "react";
// import { ChevronDown, MousePointer, Wrench, Sun } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// const services = [
//   {
//     title: "AC Service & Maintenance",
//     desc: "Installation, repair & AC servicing",
//     Icon: Wrench,
//     path: "/ac-service", // 👈 AC PAGE
//   },
//   {
//     title: "Solar Service & Maintenance",
//     desc: "Solar panels inspection & repair",
//     Icon: Sun,
//     path: "/solar-service", // (future ready)
//   },
// ];

// const ServicesDropdown = () => {
//   const [open, setOpen] = useState(false);
//   const navigate = useNavigate();

//   return (
//     <div
//       className="services-dropdown"
//       onMouseEnter={() => setOpen(true)}
//       onMouseLeave={() => setOpen(false)}
//     >
//       {/* Trigger */}
//       <button className="services-trigger">
//         Services
//         <ChevronDown size={16} className={`chevron ${open ? "rotate" : ""}`} />
//       </button>

//       {/* Dropdown */}
//       <div className={`dropdown-panel ${open ? "show" : ""}`}>
//         <div className="dropdown-grid">
//           {/* LEFT */}
//           <div className="dropdown-left">
//             <MousePointer size={32} />
//             <h4>Dedicated Support</h4>
//             <p>24/7 expert assistance for all your service needs.</p>
//           </div>

//           {/* RIGHT */}
//           <div className="dropdown-right">
//             {services.map((service) => (
//               <div
//                 className="dropdown-item"
//                 key={service.title}
//                 onClick={() => {
//                   navigate(service.path);
//                   setOpen(false);
//                 }}
//               >
//                 <service.Icon size={20} />
//                 <div>
//                   <h5>{service.title}</h5>
//                   <span>{service.desc}</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div
//           className="dropdown-footer"
//           onClick={() => {
//             navigate("/services");
//             setOpen(false);
//           }}
//         >
//           View All Services →
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ServicesDropdown;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, MousePointer, Wrench, Sun } from "lucide-react";
import "./ServicesDropdown.css";

const ServicesDropdown = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      className="services-wrapper"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Trigger */}
      <button
        className="services-btn"
        onClick={() => setOpen((prev) => !prev)} // 👈 CLICK SUPPORT
      >
        Services <ChevronDown size={16} />
      </button>

      {open && (
        <div
          className="services-dropdown"
          onMouseEnter={() => setOpen(true)} // 👈 KEEP OPEN
          onMouseLeave={() => setOpen(false)}
        >
          <div className="services-left">
            <MousePointer size={36} />
            <h4>Dedicated Support</h4>
            <p>24/7 expert assistance for all your AC & Solar service needs.</p>
          </div>

          <div className="services-right">
            <div
              className="service-item"
              onClick={() => {
                navigate("/ac-service");
                setOpen(false);
              }}
            >
              <Wrench size={22} />
              <div>
                <h5>AC Service</h5>
                <span>Installation, repair & maintenance</span>
              </div>
            </div>

            <div
              className="service-item"
              onClick={() => {
                navigate("/solar-service");
                setOpen(false);
              }}
            >
              <Sun size={22} />
              <div>
                <h5>Solar Service</h5>
                <span>Solar inspection & system maintenance</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesDropdown;
