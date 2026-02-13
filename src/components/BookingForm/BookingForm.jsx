import { useState } from "react";
import "./BookingForm.css";
// import { address, area } from "framer-motion/client";

const BookingForm = () => {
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

    console.log("Booking Data:", form);

    alert("Service booked successfully!");
    setForm({
      name: "",
      phone: "",
      service: "",
      date: "",
      message: "",
    });
  };

  return (
    <section className="booking">
      <div className="booking-inner">
        {/* LEFT TEXT */}
        <div className="booking-text">
          {/* <span>Book Now</span> */}
          <h2>Book Your Service</h2>
          <p>
            Select the service you need and book your appointment easily. Our
            team will contact you shortly.
          </p>
        </div>

        {/* RIGHT FORM */}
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

          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            required
          >
            <option value="">Select Service</option>
            <option>AC Repair</option>
            <option>Solar Installation</option>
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

          <button type="submit">Book Service</button>
        </form>
      </div>
    </section>
  );
};

export default BookingForm;
