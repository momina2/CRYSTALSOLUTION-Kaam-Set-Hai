import Marquee from "../components/Marquee/Marquee";
import Footer from "../components/Footer/Footer";
import HeroCarousel from "../components/HeroCarousel/HeroCarousel";
import OurValues from "../components/OurValues/OurValues";
import Reviews from "../components/Reviews/Reviews";
import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";
import image4 from "../assets/image4.png";

const Services = () => {

  const slides = [
  {
    title: "Solar Service",
    desc: "We provide professional solar solutions designed to deliver reliable and cost-effective energy for homes and businesses. Our services include solar panel installation, repair & maintenance, and repair to help reduce electricity costs and ensure uninterrupted power. With high-quality equipment and expert support, we ensure long-term performance and efficiency.",
    image: image1,
  },
  {
    title: "Solar Maintenance",
    desc: "We offer complete solar maintenance services to ensure your solar system operates at peak efficiency throughout the year. Our services include regular inspections, panel cleaning, performance checks, and timely repairs to prevent downtime. With proactive maintenance and expert support, we help extend the lifespan of your solar system and maximize energy output.",
    image: image2,
  },
  {
    title: "AC Service",
    desc: "We provide reliable and professional AC services to keep your cooling systems running efficiently. Our services include AC installation, repair, gas refilling, and routine maintenance to ensure optimal performance. With skilled technicians and quality workmanship, we help maintain comfort while reducing energy consumption and unexpected breakdowns.",
    image: image3,
  },
  {
    title: "AC Maintenance",
    desc: "We offer comprehensive AC maintenance services to keep your cooling systems running smoothly. Our technicians perform regular inspections, cleaning, lubrication, and performance checks to ensure optimal efficiency and longevity of your AC units. With timely maintenance and expert care, we help prevent breakdowns and maintain consistent comfort.",
    image: image4,
  },
  // {
  //   title: "Vehicle Services",
  //   desc: "Skilled professionals for all your vehicle service needs.",
  //   image: image3,
  // },
];

  return (
    <>
      {/* HERO */}
      <HeroCarousel slides={slides} />

      {/* MARQUEE */}
      <Marquee />

      <OurValues />
      
      <Reviews />

      <Footer />
    </>
  );
};

export default Services;
