import React from "react";
import "./Reviews.css";

const reviews = [
  {
    name: "Ahmed Khan",
    service: "AC Service",
    rating: 5,
    comment:
      "Excellent service! Technician was professional and fixed the AC quickly.",
  },
  {
    name: "Sara Ali",
    service: "Solar Maintenance",
    rating: 4,
    comment:
      "Very satisfied with the solar system maintenance. Highly recommended.",
  },
  {
    name: "Usman Raza",
    service: "Vehicle Service",
    rating: 5,
    comment:
      "On-time service and great quality work. Will definitely use again.",
  },
];

const Reviews = () => {
  return (
    <section className="reviews-section">
      <div className="reviews-container">
        <h2>What Our Customers Say</h2>
        <p>Real feedback from people who used our services</p>

        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <div className="review-card" key={index}>
              <div className="review-stars">
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </div>

              <p className="review-comment">“{review.comment}”</p>

              <div className="review-footer">
                <span className="review-name">{review.name}</span>
                <span className="review-service">{review.service}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
