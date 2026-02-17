


import React, { useState, useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import "../../styles/policy.css";
import Footer from "../../components/Footer/Footer";



// /* =======================
//    REFUND & CANCELLATION CONTENT
//    ======================= */

const refundCancellationContent = `
KAAM SET HAI – REFUND & CANCELLATION POLICY
Website: https://crystalsolutions.pk/kaamsethai/
Email: kaamsethai@gmail.com
Phone: +92-326-1761768
Effective Date: November 01, 2025

1. Policy Overview
This Refund & Cancellation Policy explains how cancellations, refunds, and service adjustments are handled on the Kaam Set Hai platform.

2. Service Booking Cancellation
Customers may cancel a service booking subject to the following conditions:
- Cancellations made before service confirmation may be eligible for a full refund
- Late cancellations may result in partial or no refund
- No refund will be issued once the service has started or is completed

3. Refund Eligibility
Refunds may be issued in the following cases:
- Service provider fails to arrive at the scheduled time
- Service is cancelled by Kaam Set Hai or the service provider
- Duplicate or incorrect payment made by the customer

4. Non-Refundable Cases
Refunds will not be provided in cases including but not limited to:
- Change of mind after service confirmation
- Customer unavailability at service time
- Dissatisfaction not reported during service completion

5. Refund Processing
Approved refunds will be processed through the original payment method where applicable. Refund processing time may vary depending on the payment provider.

6. Service Rescheduling
Customers may request rescheduling of services subject to availability. Rescheduling requests must be made before the scheduled service time.

7. Service Provider Cancellations
If a service provider cancels a confirmed booking, Kaam Set Hai will assist in rescheduling or issuing a refund where applicable.

8. Platform Disclaimer
Kaam Set Hai acts as a service facilitation platform and does not guarantee refunds in all cases. Final refund decisions are subject to policy review.

9. Policy Misuse
Any attempt to misuse this policy, including false claims or repeated cancellations, may result in account suspension or termination.

10. Changes to This Policy
Kaam Set Hai reserves the right to update or modify this policy at any time. Continued use of the platform indicates acceptance of the updated policy.

11. Contact Information
For refund or cancellation-related inquiries, please contact us using the details below.

Email: kaamsethai@gmail.com
Phone: +92-326-1761768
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

const parsedData = parsePolicy(refundCancellationContent);

/* =======================
   COMPONENT
   ======================= */

const RefundCancellation = () => {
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
          <h1>Refund & Cancellation</h1>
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

export default RefundCancellation;
