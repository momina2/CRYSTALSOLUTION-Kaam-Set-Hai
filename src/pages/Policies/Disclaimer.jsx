

import React, { useState, useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import "../../styles/policy.css";
import Footer from "../../components/Footer/Footer";


// /* =======================
//    DISCLAIMER CONTENT
//    ======================= */

const disclaimerContent = `
KAAM SET HAI – DISCLAIMER
Website: https://crystalsolutions.pk/kaamsethai/
Email: kaamsethai@gmail.com
Phone: +92-326-1761768
Effective Date: November 01, 2025

1. General Disclaimer
Kaam Set Hai is a service facilitation platform that connects customers with independent service providers. Kaam Set Hai does not directly provide any services listed on the platform.

2. No Professional Guarantee
While we strive to connect users with reliable service providers, Kaam Set Hai does not guarantee the quality, accuracy, reliability, or suitability of any service provided by third-party vendors.

3. Service Provider Responsibility
All services are performed by independent service providers. Any issues, damages, delays, or disputes arising from service delivery are the sole responsibility of the service provider.

4. Limitation of Liability
Kaam Set Hai shall not be held liable for any direct, indirect, incidental, or consequential damages resulting from the use of the platform or services booked through it.

5. Service Availability
Service availability may vary based on location, provider availability, and other factors. Kaam Set Hai does not guarantee uninterrupted or error-free service availability.

6. Information Accuracy
All information provided on the platform is for general purposes only. Kaam Set Hai makes no representations regarding the completeness or accuracy of content or service descriptions.

7. Third-Party Links
The platform may contain links to third-party websites or services. Kaam Set Hai is not responsible for the content, policies, or practices of these third-party platforms.

8. User Responsibility
Users are responsible for verifying service details, pricing, and suitability before confirming a booking. Kaam Set Hai shall not be responsible for user decisions made based on platform information.

9. Force Majeure
Kaam Set Hai shall not be liable for service delays or failures caused by events beyond reasonable control, including but not limited to natural disasters, strikes, technical failures, or government actions.

10. Policy Updates
This Disclaimer may be updated from time to time. Continued use of the platform indicates acceptance of the revised Disclaimer.

11. Contact Information
If you have any questions regarding this Disclaimer, please contact us using the details below.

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

const parsedData = parsePolicy(disclaimerContent);

/* =======================
   COMPONENT
   ======================= */

const Disclaimer = () => {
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
          <h1>Disclaimer</h1>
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

export default Disclaimer;
