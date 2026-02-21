// import { useState } from "react";
// import "./BookingForm.css";
// // import { address, area } from "framer-motion/client";

// const BookingForm = () => {
//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     address: "",
//     city: "",
//     area: "",
//     service: "",
//     date: "",
//     message: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     console.log("Booking Data:", form);

//     alert("Service booked successfully!");
//     setForm({
//       name: "",
//       phone: "",
//       address: "",
//       city: "",
//       area: "",
//       service: "",
//       date: "",
//       message: "",
//     });
//   };

//   return (
//     <section className="booking">
//       <div className="booking-inner">
//         <div className="booking-text">
//           <h2>Book Your Service</h2>
//           <p>
//             Select the service you need and book your appointment easily. Our
//             team will contact you shortly.
//           </p>
//         </div>

//         {/* RIGHT FORM */}
//         <form className="booking-form" onSubmit={handleSubmit}>
//           <input
//             type="tel"
//             name="phone"
//             placeholder="Phone Number *"
//             value={form.phone}
//             onChange={handleChange}
//             required
//           />
//           <input
//             type="text"
//             name="name"
//             placeholder="Your Name *"
//             value={form.name}
//             onChange={handleChange}
//             required
//           />

//           <input
//             type="text"
//             name="address"
//             placeholder="Address *"
//             value={form.address}
//             onChange={handleChange}
//             required
//           />
//           <input
//             type="text"
//             name="city"
//             placeholder="City *"
//             value={form.city}
//             onChange={handleChange}
//             required
//           />
//           <input
//             type="text"
//             name="area"
//             placeholder="Area *"
//             value={form.area}
//             onChange={handleChange}
//             required
//           />

//           <select
//             name="service"
//             value={form.service}
//             onChange={handleChange}
//             required
//           >
//             <option value="">Select Service</option>
//             <option>AC Repair</option>
//             <option>Solar Installation</option>
//           </select>

//           <input
//             type="date"
//             name="date"
//             value={form.date}
//             onChange={handleChange}
//             required
//           />

//           <textarea
//             name="message"
//             placeholder="Additional Details"
//             value={form.message}
//             onChange={handleChange}
//           />

//           <button type="submit">Book Service</button>
//         </form>
//       </div>
//     </section>
//   );
// };

// export default BookingForm;

import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import "./BookingForm.css";

/* ===== SERVICE OPTIONS ===== */
const AC_SERVICES = [
  "AC Installation",
  "General Service",
  "Normal Service",
  "AC Repair",
  "Gas Refilling",
  "Leakage Repair",
  "PCB Repair",
  "Visit Charges",
];

const SOLAR_SERVICES = [
  "Solar Service (Per Plate)",
  "Solar Panel Cleaning",
  "Solar Maintenance",
  "Inverter Repair",
  "Visit Charges",
];

/* ALL SERVICES (for navbar booking) */
const ALL_SERVICES = [
  ...AC_SERVICES.map((s) => `AC – ${s}`),
  ...SOLAR_SERVICES.map((s) => `Solar – ${s}`),
];

const BookingForm = () => {
  const [searchParams] = useSearchParams();
  const serviceType = searchParams.get("type"); // ac | solar | null

  let serviceOptions = ALL_SERVICES;
  let heading = "Book Your Service";

  if (serviceType === "ac") {
    serviceOptions = AC_SERVICES;
    heading = "Book AC Service";
  }

  if (serviceType === "solar") {
    serviceOptions = SOLAR_SERVICES;
    heading = "Book Solar Service";
  }

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    area: "",
    service: "",
    date: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Booking Data:", {
      ...form,
      serviceType: serviceType || "all",
    });

    alert("Service booked successfully!");

    setForm({
      name: "",
      phone: "",
      address: "",
      city: "",
      area: "",
      service: "",
      date: "",
      message: "",
    });
  };

  return (
    <section className="booking">
      <div className="booking-inner">
        <div className="booking-text">
          <h2>{heading}</h2>
          <p>
            Select the service you need and book your appointment easily. Our
            team will contact you shortly.
          </p>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number *"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="name"
            placeholder="Your Name *"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="address"
            placeholder="Address *"
            value={form.address}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="city"
            placeholder="City *"
            value={form.city}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="area"
            placeholder="Area *"
            value={form.area}
            onChange={handleChange}
            required
          />

          {/* 🔥 SMART DROPDOWN */}
          <select
            key={serviceType || "all"} // ✅ auto reset, no useEffect
            name="service"
            value={form.service}
            onChange={handleChange}
            required
          >
            <option value="">Select Service</option>
            {serviceOptions.map((item, index) => (
              <option key={index} value={item}>
                {item}
              </option>
            ))}
          </select>

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Additional Details"
            value={form.message}
            onChange={handleChange}
          />

          <button type="submit">{heading}</button>
        </form>
      </div>
    </section>
  );
};

export default BookingForm;
