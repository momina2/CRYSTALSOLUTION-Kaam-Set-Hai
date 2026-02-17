import Marquee from "../components/Marquee/Marquee";
import HeroCarousel from "../components/HeroCarousel/HeroCarousel";
import BookingImg from "../assets/booking.png";
import Footer from "../components/Footer/Footer";
import BookingForm from "../components/BookingForm/BookingForm";

const BookService = () => {
  const slides = [
    {
      title: "Booking",
      desc: "Schedule your AC or Solar service with confidence. Our platform connects you with verified experts for installation, repair, and maintenance, ensuring timely service, transparent communication, and reliable results.",
      image: BookingImg,
    },
  ];

  return (
    <>
      <HeroCarousel slides={slides} />
      <Marquee />
      <BookingForm />
      <Footer />
    </>
  );
};

export default BookService;
