


import React, { useState, useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import "../../styles/policy.css";
import Footer from "../../components/Footer/Footer";




// /* =======================
//    TERMS & CONDITIONS CONTENT
//    ======================= */

const termsConditionsContent = `
KAAM SET HAI – TERMS & CONDITIONS
Website: https://crystalsolutions.pk/kaamsethai/
Email: kaamsethai@gmail.com
Phone: +92-326-1761768
Effective Date: November 01, 2025

1. Acceptance of Terms
By accessing or using Kaam Set Hai, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our services.

2. Nature of Services
Kaam Set Hai is a service facilitation platform that connects customers with independent service providers for services including but not limited to cleaning, repair, maintenance, and installation.

3. User Eligibility
By using this platform, you confirm that:
- You are at least 18 years old
- Information provided by you is accurate and complete
- You will use the platform for lawful purposes only

4. Booking & Service Fulfillment
Kaam Set Hai facilitates bookings but does not directly provide services. Service quality, execution, and completion are the responsibility of the service provider.

5. Pricing & Payments
Prices displayed are subject to change. Final service charges may vary based on job scope, location, or additional requirements identified during service delivery.

6. Cancellation & Refunds
Cancellations and refunds are governed by our Refund & Cancellation Policy. Please review it carefully before making a booking.

7. User Responsibilities
Users agree:
- Not to misuse the platform
- Not to provide false or misleading information
- To cooperate with service providers during service delivery

8. Vendor Responsibilities
Service providers are responsible for:
- Providing services professionally and safely
- Complying with applicable laws
- Honoring service commitments

9. Platform Disclaimer
Kaam Set Hai acts solely as an intermediary and is not responsible for service outcomes, damages, delays, or disputes between users and service providers.

10. Limitation of Liability
Kaam Set Hai shall not be liable for any indirect, incidental, or consequential damages arising from the use of the platform or services.

11. Suspension & Termination
We reserve the right to suspend or terminate accounts due to misuse, fraud, non-compliance, or violation of these Terms.

12. Intellectual Property
All content, logos, designs, and trademarks belong to Kaam Set Hai and may not be used without written permission.

13. Third-Party Links
The platform may include links to third-party services. Kaam Set Hai is not responsible for their content or practices.

14. Governing Law
These Terms & Conditions shall be governed by and interpreted in accordance with the laws of Pakistan.

15. Changes to Terms
We may update these Terms & Conditions at any time. Continued use of the platform constitutes acceptance of revised terms.

16. Contact Information
For questions regarding these Terms & Conditions, please contact us.

Email: support@kaamsethai.com
Phone: +92-300-0000000
`;
/* =======================
   HELPERS
   ======================= */

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

const parsePolicy = (text) => {
  const lines = text
    .trim()
    .split("\n")
    .filter((line) => line.trim() !== "");

  const headerLines = lines.slice(0, 5);
  const bodyLines = lines.slice(5);

  const metadata = {
    title: headerLines[0],
    website: headerLines[1]?.replace("Website: ", ""),
    email: headerLines[2]?.replace("Email: ", ""),
    phone: headerLines[3]?.replace("Phone: ", ""),
    effectiveDate: headerLines[4]?.replace("Effective Date: ", ""),
  };

  const sections = [];
  let currentSection = null;
  let inList = false;

  bodyLines.forEach((line) => {
    const sectionMatch = line.match(/^(\d+\.\s+)(.+)/);
    const listMatch = line.match(/^-\s(.+)/);

    if (sectionMatch) {
      if (currentSection) sections.push(currentSection);
      currentSection = {
        number: sectionMatch[1],
        title: sectionMatch[2],
        id: slugify(sectionMatch[2]),
        content: [],
      };
      inList = false;
    } else if (currentSection && listMatch) {
      if (!inList) {
        currentSection.content.push({ type: "list", items: [] });
        inList = true;
      }
      currentSection.content.at(-1).items.push(listMatch[1]);
    } else if (currentSection) {
      inList = false;
      currentSection.content.push({ type: "paragraph", text: line });
    }
  });

  if (currentSection) sections.push(currentSection);

  return { metadata, sections };
};

const parsedData = parsePolicy(termsConditionsContent);

/* =======================
   COMPONENT
   ======================= */

const TermsConditions = () => {
  const [activeId, setActiveId] = useState(parsedData.sections[0]?.id);
  const contentRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-120px 0px -70% 0px" }
    );

    contentRef.current
      ?.querySelectorAll("h2[id]")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* POLICY CONTENT */}
      <div className="policy-page">
        {/* LEFT – TABLE OF CONTENTS */}
        <aside className="policy-toc">
          <h3>Table of Contents</h3>
          <ul>
            {parsedData.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  style={{
                    fontWeight: activeId === section.id ? "700" : "400",
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById(section.id)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {section.number} {section.title}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        {/* RIGHT – CONTENT */}
        <main ref={contentRef} className="policy-content">
          <h1>Terms & Conditions</h1>
          <p className="policy-date">
            Effective Date: {parsedData.metadata.effectiveDate}
          </p>

          {parsedData.sections.map((section) => (
            <section key={section.id}>
              <h2 id={section.id}>
                {section.number} {section.title}
              </h2>

              {section.content.map((item, i) =>
                item.type === "list" ? (
                  <ul key={i}>
                    {item.items.map((li, j) => (
                      <li key={j}>{li}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={i}>{item.text}</p>
                )
              )}
            </section>
          ))}
        </main>
      </div>

      {/* FOOTER */}
      <Footer />
    </>
  );
};

export default TermsConditions;
