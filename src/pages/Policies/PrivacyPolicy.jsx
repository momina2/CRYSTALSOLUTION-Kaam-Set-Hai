

import React, { useState, useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import "../../styles/policy.css";
import Footer from "../../components/Footer/Footer";



// /* =======================
//    PRIVACY POLICY CONTENT
//    ======================= */

const privacyPolicyContent = `
KAAM SET HAI – PRIVACY POLICY
Website: https://crystalsolutions.pk/kaamsethai/
Email: kaamsethai@gmail.com
Phone: +92-326-1761768
Effective Date: November 01, 2025

1. Introduction
Kaam Set Hai respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your data when you use our website and services.

2. Information We Collect
We may collect the following types of information:
- Full name
- Phone number
- Email address
- Service location
- Booking and service details
- Communication history via WhatsApp, phone calls, or emails

3. How We Use Your Information
Your information is used to:
- Process and manage service bookings
- Connect customers with verified service providers
- Send booking confirmations, updates, and support messages
- Improve platform performance and user experience
- Prevent fraud, misuse, and unauthorized activities

4. WhatsApp & Communication Consent
By using Kaam Set Hai, you consent to receive communications via WhatsApp, SMS, phone calls, or email regarding bookings, service updates, promotions, and customer support.

5. Data Sharing & Disclosure
We do not sell or rent your personal information. Data may only be shared with:
- Service providers to fulfill booked services
- Technical and hosting partners for platform operations
- Legal authorities when required by law or regulation

6. Data Security
We implement appropriate technical and organizational measures to protect your personal data. However, no online platform can guarantee complete security.

7. Cookies & Analytics
We may use cookies and analytics tools to:
- Analyze website traffic
- Improve functionality and performance
- Enhance overall user experience

8. User Responsibilities
Users are responsible for providing accurate and up-to-date information. Kaam Set Hai is not responsible for issues arising from incorrect user-provided data.

9. Third-Party Links
Our website may contain links to third-party websites or services. We are not responsible for their privacy policies or content.

10. Policy Updates
We reserve the right to update this Privacy Policy at any time. Continued use of our services indicates acceptance of the updated policy.

11. Contact Information
If you have any questions or concerns regarding this Privacy Policy, please contact us using the information below.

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

const parsedData = parsePolicy(privacyPolicyContent);

/* =======================
   COMPONENT
   ======================= */

const PrivacyPolicy = () => {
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
          <h1>Privacy Policy</h1>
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

export default PrivacyPolicy;
