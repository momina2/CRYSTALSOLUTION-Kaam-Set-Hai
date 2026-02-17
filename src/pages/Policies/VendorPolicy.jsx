




import React, { useState, useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import "../../styles/policy.css";
import Footer from "../../components/Footer/Footer";

// /* =======================
//    VENDOR POLICY CONTENT
//    ======================= */

const vendorPolicyContent = `
KAAM SET HAI – VENDOR POLICY
Website: https://crystalsolutions.pk/kaamsethai/
Email: kaamsethai@gmail.com
Phone: +92-326-1761768
Effective Date: November 01, 2025

1. Policy Overview
This Vendor Policy defines the terms, responsibilities, and guidelines for service providers ("Vendors") registered on the Kaam Set Hai platform.

2. Vendor Registration
Vendors must provide accurate and complete information during registration. Kaam Set Hai reserves the right to verify vendor details and approve or reject registrations at its discretion.

3. Vendor Responsibilities
Vendors are responsible for:
- Providing services professionally and honestly
- Arriving on time for scheduled services
- Using appropriate tools and equipment
- Complying with applicable local laws and regulations

4. Service Quality Standards
Vendors must maintain acceptable service quality standards. Repeated complaints, poor service quality, or unprofessional conduct may result in suspension or removal from the platform.

5. Pricing & Charges
Vendors must honor the agreed pricing shared with customers. Any additional charges must be clearly communicated and approved by the customer before service execution.

6. Customer Interaction
Vendors are expected to maintain respectful and professional behavior with customers at all times. Any form of harassment, misconduct, or abuse will not be tolerated.

7. Cancellations & No-Shows
Vendors must inform Kaam Set Hai in advance if they are unable to fulfill a confirmed booking. Repeated cancellations or no-shows may lead to penalties or account termination.

8. Safety & Liability
Vendors are responsible for their own safety and the safe execution of services. Kaam Set Hai is not liable for injuries, damages, or losses caused during service delivery.

9. Payments & Settlements
Payment terms, commissions, or settlements (if applicable) will be communicated separately. Kaam Set Hai does not guarantee earnings or job volume to vendors.

10. Account Suspension & Termination
Kaam Set Hai reserves the right to suspend or terminate vendor accounts for policy violations, fraud, misuse of the platform, or repeated customer complaints.

11. Confidentiality
Vendors must not misuse customer data obtained through the platform. Any breach of confidentiality may result in legal action and account termination.

12. Platform Disclaimer
Kaam Set Hai acts solely as a facilitation platform and does not control or supervise vendor services. Vendors operate as independent service providers.

13. Policy Updates
Kaam Set Hai reserves the right to update this Vendor Policy at any time. Continued use of the platform constitutes acceptance of the revised policy.

14. Contact Information
For vendor-related questions or concerns, please contact us using the details below.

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

const parsedData = parsePolicy(vendorPolicyContent);

/* =======================
   COMPONENT
   ======================= */

const VendorPolicy = () => {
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
          <h1>Vendor Policy</h1>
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

export default VendorPolicy;
