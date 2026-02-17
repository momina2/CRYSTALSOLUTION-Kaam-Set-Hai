import Marquee from "../components/Marquee/Marquee";
import HeroCarousel from "../components/HeroCarousel/HeroCarousel";
import VendorRegistration from "../components/VendorRegistration/VendorRegistration";
import FeedbackImg from "../assets/feedback.png";
import Footer from "../components/Footer/Footer"; 
import Feedback from "../components/TeamFeedback/TeamFeedback";

const FeedbackPage = () => {
  const slides = [
    {
      title: "Customer Feedback",
      desc: "We value your feedback! Share your experience with our services and help us improve. Your insights are crucial in making our platform better for everyone.",
      image: FeedbackImg,
    },
  ];

  return (
    <>
      <HeroCarousel slides={slides} />
      <Marquee />
      <Feedback />
      <Footer />
    </>
  );
};

export default FeedbackPage;
