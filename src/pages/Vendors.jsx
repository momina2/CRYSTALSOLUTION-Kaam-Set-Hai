import Marquee from "../components/Marquee/Marquee";
import HeroCarousel from "../components/HeroCarousel/HeroCarousel";
import VendorRegistration from "../components/VendorRegistration/VendorRegistration";
import VendorImg from "../assets/vendors.png";
import Footer from "../components/Footer/Footer"; 

const Vendors = () => {
  const slides = [
    {
      title: "Vendor Registration",
      desc: "Become a part of our professional AC and Solar vendor network. We help skilled service providers connect with genuine customers, streamline bookings, and expand their business presence. Our platform is designed to support reliable, efficient, and high-quality service delivery.",
      image: VendorImg,
    },
  ];

  return (
    <>
      <HeroCarousel slides={slides} />
      <Marquee />
      <VendorRegistration />
      <Footer />
    </>
  );
};

export default Vendors;
