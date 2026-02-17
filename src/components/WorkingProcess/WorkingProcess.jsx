import { useEffect, useRef, useState } from "react";
import "./WorkingProcess.css";
import {
  CalendarCheck,
  PhoneCall,
  UserCheck,
  CreditCard,
  Star,
} from "lucide-react";

const steps = [
  {
    title: "Book Your Service",
    desc: "Book via website or WhatsApp portal.",
    Icon: CalendarCheck,
  },
  {
    title: "Confirmation Call",
    desc: "Our team contacts you to confirm details.",
    Icon: PhoneCall,
  },
  {
    title: "Technician Visit",
    desc: "A technician visits your location.",
    Icon: UserCheck,
  },
  {
    title: "Service & Payment",
    desc: "Service is completed & payment collected.",
    Icon: CreditCard,
  },
  {
    title: "Feedback",
    desc: "Share your experience with us.",
    Icon: Star,
  },
];

const WorkingProcess = ({ title = "How It Works" }) => {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect(); // 🔒 run ONLY on scroll once
        }
      },
      {
        threshold: 0.4,
        rootMargin: "0px 0px -120px 0px", // ⭐ KEY FIX
      }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="process-section">
      <h2 className="process-title">{title}</h2>

      <div className="process-timeline">
        {steps.map((step, index) => (
          <div
            key={index}
            className={`process-step ${active ? "animate" : ""}`}
            style={{ transitionDelay: `${index * 0.25}s` }}
          >
            <div className="process-icon">
              <step.Icon size={26} />
            </div>
            <h4>{step.title}</h4>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkingProcess;
