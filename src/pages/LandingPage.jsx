import Marquee from "../components/Marquee/Marquee";
import Footer from "../components/Footer/Footer";
import HeroCarousel from "../components/HeroCarousel/HeroCarousel";
import OurValues from "../components/OurValues/OurValues";

const Services = () => {
  return (
    <>
      {/* HERO */}
      <HeroCarousel />

      {/* MARQUEE */}
      <Marquee />

      <OurValues />

      <Footer />
    </>
  );
};

export default Services;
