// import React from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/pagination";

// import "./HeroCarousel.css";

// import image1 from "../../assets/image1.png";
// import image2 from "../../assets/image2.png";
// import image3 from "../../assets/image3.png";
// import image4 from "../../assets/image4.png";

// // import image3 from "../../assets/image3.png";

// const slides = [
//   {
//     title: "Solar Service",
//     desc: "We provide professional solar solutions designed to deliver reliable and cost-effective energy for homes and businesses. Our services include solar panel installation, repair & maintenance, and repair to help reduce electricity costs and ensure uninterrupted power. With high-quality equipment and expert support, we ensure long-term performance and efficiency.",
//     image: image1,
//   },
//   {
//     title: "Solar Maintenance",
//     desc: "We offer complete solar maintenance services to ensure your solar system operates at peak efficiency throughout the year. Our services include regular inspections, panel cleaning, performance checks, and timely repairs to prevent downtime. With proactive maintenance and expert support, we help extend the lifespan of your solar system and maximize energy output.",
//     image: image2,
//   },
//   {
//     title: "AC Service",
//     desc: "We provide reliable and professional AC services to keep your cooling systems running efficiently. Our services include AC installation, repair, gas refilling, and routine maintenance to ensure optimal performance. With skilled technicians and quality workmanship, we help maintain comfort while reducing energy consumption and unexpected breakdowns.",
//     image: image3,
//   },
//   {
//     title: "AC Maintenance",
//     desc: "We offer comprehensive AC maintenance services to keep your cooling systems running smoothly. Our technicians perform regular inspections, cleaning, lubrication, and performance checks to ensure optimal efficiency and longevity of your AC units. With timely maintenance and expert care, we help prevent breakdowns and maintain consistent comfort.",
//     image: image4,
//   },
//   // {
//   //   title: "Vehicle Services",
//   //   desc: "Skilled professionals for all your vehicle service needs.",
//   //   image: image3,
//   // },
// ];

// const HeroCarousel = () => {
//   return (
//     <section className="hero-section">
//       <Swiper
//         modules={[Autoplay, Pagination]}
//         autoplay={{ delay: 4000, disableOnInteraction: false }}
//         pagination={{ clickable: true }}
//         loop
//       >
//         {slides.map((slide, index) => (
//           <SwiperSlide key={index}>
//             <div className="hero-container">
//               <div className="hero-content">
//                 <div className="hero-text">
//                   <h1>{slide.title}</h1>
//                   <p>{slide.desc}</p>
//                   <button className="hero-btn">Get Service</button>
//                 </div>

//                 <div className="hero-image">
//                   <img src={slide.image} alt={slide.title} />
//                 </div>
//               </div>
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </section>
//   );
// };

// export default HeroCarousel;




import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "./HeroCarousel.css";

const HeroCarousel = ({ slides }) => {
  return (
    <section className="hero-section">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="hero-container">
              <div className="hero-content">
                
                <div className="hero-text">
                  <h1>{slide.title}</h1>
                  <p>{slide.desc}</p>

                  {slide.buttonText && (
                    <button className="hero-btn">
                      {slide.buttonText}
                    </button>
                  )}
                </div>

                <div className="hero-image">
                  <img src={slide.image} alt={slide.title} />
                </div>

              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default HeroCarousel;
