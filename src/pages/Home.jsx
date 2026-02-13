import PageHeader from "../components/PageHeader/PageHeader";
import Marquee from "../components/Marquee/Marquee";
import ServiceCard from "../components/ServiceCard/ServiceCard";
import SectionHeader from "../components/SectionHeader/SectionHeader";

import ac from "../assets/icons/ac.svg";
import solar from "../assets/icons/solar.svg";
// import machine from "../assets/icons/machine.svg";

import CTA from "../components/CTA/CTA";
import Contact from "../components/Contact/Contact";
import Footer from "../components/Footer/Footer";
import HeroCarousel from "../components/HeroCarousel/HeroCarousel";
import BookingForm from "../components/BookingForm/BookingForm";
import VendorRegistration from "../components/VendorRegistration/VendorRegistration";
import Reviews from "../components/Reviews/Reviews";
import TeamFeedback from "../components/TeamFeedback/TeamFeedback";

const Services = () => {
  const services = [
    { title: "AC Service", icon: ac },
    { title: "Solar", icon: solar },
    // { title: "Vehicle", icon: machine },
  ];

  return (
    <>
      {/* HERO */}
      <HeroCarousel />

      {/* MARQUEE */}
      <Marquee />

      {/* SERVICES SECTION */}
      <SectionHeader title="Services" />

      <div className="services-grid">
        {services.map((item, i) => (
          <ServiceCard key={i} title={item.title} icon={item.icon} />
        ))}
      </div>

      {/* 🔥 VENDOR REGISTRATION (ANCHOR TARGET) */}
      <section id="vendors">
        <VendorRegistration />
      </section>

      {/* BOOKING */}
      <section id="booking">
        <BookingForm />
      </section>

      {/* REVIEWS */}
      <Reviews />
      {/* <TeamFeedback /> */}

      {/* CTA */}
      {/* <CTA /> */}

      {/* CONTACT */}
      {/* <Contact /> */}

      {/* FOOTER */}
      <Footer />
    </>
  );
};

export default Services;
