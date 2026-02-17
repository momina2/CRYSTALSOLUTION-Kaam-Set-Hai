// import React, { useState, useEffect, useRef } from "react";
// import { ArrowUp } from "lucide-react";
// import "../../styles/policy.css";

// /* =======================
//    SERVICE POLICY CONTENT
//    ======================= */

// const servicePolicyContent = `
// KAAM SET HAI – SERVICE POLICY
// Website: https://crystalsolutions.pk/kaamsethai/
// Email: kaamsethai@gmail.com
// Phone: +92-326-1761768
// Effective Date: November 01, 2025

// 1. Policy Overview
// This Service Policy outlines how services are provided, managed, and delivered through the Kaam Set Hai platform.

// 2. Nature of Services
// Kaam Set Hai connects customers with independent service providers offering services including but not limited to cleaning, repair, maintenance, and installation. Kaam Set Hai does not directly perform these services.

// 3. Service Availability
// Service availability depends on location, service category, and provider availability. Kaam Set Hai does not guarantee availability in all areas at all times.

// 4. Service Booking Process
// Customers can request services through the platform. Once a booking is confirmed, service details including date, time, and scope will be shared with the assigned service provider.

// 5. Scope of Work
// The scope of work is based on information provided by the customer at the time of booking. Any additional work requested during service delivery may result in additional charges.

// 6. Pricing & Estimates
// Service prices are estimates and may vary depending on job complexity, location, or additional requirements identified during service execution.

// 7. Service Completion
// Service providers are expected to complete services professionally and within the agreed scope. Customers are advised to review service completion before confirming satisfaction.

// 8. Service Issues & Complaints
// Any service-related issues should be reported immediately or within a reasonable time after service completion so that appropriate action can be taken.

// 9. Warranty & Guarantees
// Any warranty or service guarantee is solely the responsibility of the service provider unless explicitly stated otherwise.

// 10. Safety & Conduct
// Service providers are expected to follow safety standards and professional conduct. Customers must ensure a safe working environment during service delivery.

// 11. Platform Disclaimer
// Kaam Set Hai acts only as a facilitation platform and is not liable for service quality, delays, damages, or disputes arising between customers and service providers.

// 12. Policy Violations
// Violation of this Service Policy by customers or service providers may result in account suspension or termination.

// 13. Changes to Service Policy
// Kaam Set Hai reserves the right to modify this Service Policy at any time. Continued use of the platform signifies acceptance of the updated policy.

// 14. Contact Information
// For service-related questions or concerns, please contact us using the details below.

// Email: kaamsethai@gmail.com
// Phone: +92-326-1761768
// `;

// /* =======================
//    HELPERS
//    ======================= */

// const slugify = (text) =>
//   text
//     .toLowerCase()
//     .replace(/[^a-z0-9\s-]/g, "")
//     .trim()
//     .replace(/\s+/g, "-")
//     .replace(/-+/g, "-");

// const parsePolicy = (text) => {
//   const lines = text
//     .trim()
//     .split("\n")
//     .filter((line) => line.trim() !== "");

//   const headerLines = lines.slice(0, 5);
//   const bodyLines = lines.slice(5);

//   const metadata = {
//     title: headerLines[0],
//     website: headerLines[1]?.replace("Website: ", ""),
//     email: headerLines[2]?.replace("Email: ", ""),
//     phone: headerLines[3]?.replace("Phone: ", ""),
//     effectiveDate: headerLines[4]?.replace("Effective Date: ", ""),
//   };

//   const sections = [];
//   let currentSection = null;
//   let inList = false;

//   bodyLines.forEach((line) => {
//     const sectionMatch = line.match(/^(\d+\.\s+)(.+)/);
//     const listMatch = line.match(/^-\s(.+)/);

//     if (sectionMatch) {
//       if (currentSection) sections.push(currentSection);
//       currentSection = {
//         number: sectionMatch[1],
//         title: sectionMatch[2],
//         id: slugify(sectionMatch[2]),
//         content: [],
//       };
//       inList = false;
//     } else if (currentSection && listMatch) {
//       if (!inList) {
//         currentSection.content.push({ type: "list", items: [] });
//         inList = true;
//       }
//       currentSection.content.at(-1).items.push(listMatch[1]);
//     } else if (currentSection) {
//       inList = false;
//       currentSection.content.push({ type: "paragraph", text: line });
//     }
//   });

//   if (currentSection) sections.push(currentSection);

//   return { metadata, sections };
// };

// const parsedData = parsePolicy(servicePolicyContent);

// /* =======================
//    COMPONENTS
//    ======================= */

// const TableOfContents = ({ sections, activeId }) => (
//   <div className="sticky top-[100px] hidden lg:block w-full max-w-xs pr-4">
//     <h3 className="text-lg font-bold mb-4 border-b pb-2">
//       Table of Contents
//     </h3>
//     <ul className="space-y-2">
//       {sections.map((s) => (
//         <li key={s.id}>
//           <a
//             href={`#${s.id}`}
//             onClick={(e) => {
//               e.preventDefault();
//               document
//                 .getElementById(s.id)
//                 ?.scrollIntoView({ behavior: "smooth" });
//             }}
//             className={`block text-sm pl-3 transition ${
//               activeId === s.id
//                 ? "font-bold text-blue-700 border-l-4 border-blue-700 -ml-3"
//                 : "text-gray-600 hover:text-gray-900"
//             }`}
//           >
//             <span className="mr-1 font-semibold">{s.number}</span>
//             {s.title}
//           </a>
//         </li>
//       ))}
//     </ul>
//   </div>
// );

// const ServicePolicy = () => {
//   const [activeId, setActiveId] = useState(parsedData.sections[0]?.id);
//   const contentRef = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         const visible = entries.find((e) => e.isIntersecting);
//         if (visible) setActiveId(visible.target.id);
//       },
//       { rootMargin: "-100px 0px -70% 0px" }
//     );

//     contentRef.current
//       ?.querySelectorAll("h2[id]")
//       .forEach((el) => observer.observe(el));

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div className="bg-white py-12 h-screen overflow-hidden">
//       <div className="container mx-auto px-4 flex">
//         <div className="w-1/4">
//           <TableOfContents
//             sections={parsedData.sections}
//             activeId={activeId}
//           />
//         </div>

//         <div
//           ref={contentRef}
//           className="w-full lg:w-3/4 h-screen overflow-y-auto pr-6"
//         >
//           <h1 className="text-3xl font-extrabold mb-2">
//             {parsedData.metadata.title.replace("KAAM SET HAI – ", "")}
//           </h1>

//           <p className="text-sm text-gray-500 mb-10">
//             Effective Date:
//             <span className="font-semibold ml-1">
//               {parsedData.metadata.effectiveDate}
//             </span>
//           </p>

//           {parsedData.sections.map((section) => (
//             <div key={section.id} className="mb-10">
//               <h2
//                 id={section.id}
//                 className="text-xl font-bold mb-4 scroll-mt-[100px]"
//               >
//                 <span className="text-blue-700 mr-2">{section.number}</span>
//                 {section.title}
//               </h2>

//               <div className="space-y-4 text-gray-700">
//                 {section.content.map((item, i) =>
//                   item.type === "list" ? (
//                     <ul key={i} className="list-disc pl-6 space-y-2">
//                       {item.items.map((li, j) => (
//                         <li key={j}>{li}</li>
//                       ))}
//                     </ul>
//                   ) : (
//                     <p key={i}>{item.text}</p>
//                   )
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <button
//         className="fixed bottom-6 right-6 bg-blue-700 text-white p-3 rounded-full shadow-lg"
//         onClick={() =>
//           contentRef.current.scrollTo({ top: 0, behavior: "smooth" })
//         }
//       >
//         <ArrowUp size={22} />
//       </button>
//     </div>
//   );
// };

// export default ServicePolicy;







import React, { useState, useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import "../../styles/policy.css";
import Footer from "../../components/Footer/Footer";



// /* =======================
//    SERVICE POLICY CONTENT
//    ======================= */

const servicePolicyContent = `
KAAM SET HAI – SERVICE POLICY
Website: https://crystalsolutions.pk/kaamsethai/
Email: kaamsethai@gmail.com
Phone: +92-326-1761768
Effective Date: November 01, 2025

1. Policy Overview
This Service Policy outlines how services are provided, managed, and delivered through the Kaam Set Hai platform.

2. Nature of Services
Kaam Set Hai connects customers with independent service providers offering services including but not limited to cleaning, repair, maintenance, and installation. Kaam Set Hai does not directly perform these services.

3. Service Availability
Service availability depends on location, service category, and provider availability. Kaam Set Hai does not guarantee availability in all areas at all times.

4. Service Booking Process
Customers can request services through the platform. Once a booking is confirmed, service details including date, time, and scope will be shared with the assigned service provider.

5. Scope of Work
The scope of work is based on information provided by the customer at the time of booking. Any additional work requested during service delivery may result in additional charges.

6. Pricing & Estimates
Service prices are estimates and may vary depending on job complexity, location, or additional requirements identified during service execution.

7. Service Completion
Service providers are expected to complete services professionally and within the agreed scope. Customers are advised to review service completion before confirming satisfaction.

8. Service Issues & Complaints
Any service-related issues should be reported immediately or within a reasonable time after service completion so that appropriate action can be taken.

9. Warranty & Guarantees
Any warranty or service guarantee is solely the responsibility of the service provider unless explicitly stated otherwise.

10. Safety & Conduct
Service providers are expected to follow safety standards and professional conduct. Customers must ensure a safe working environment during service delivery.

11. Platform Disclaimer
Kaam Set Hai acts only as a facilitation platform and is not liable for service quality, delays, damages, or disputes arising between customers and service providers.

12. Policy Violations
Violation of this Service Policy by customers or service providers may result in account suspension or termination.

13. Changes to Service Policy
Kaam Set Hai reserves the right to modify this Service Policy at any time. Continued use of the platform signifies acceptance of the updated policy.

14. Contact Information
For service-related questions or concerns, please contact us using the details below.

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

const parsedData = parsePolicy(servicePolicyContent);

/* =======================
   COMPONENT
   ======================= */

const ServicePolicy = () => {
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
          <h1>Service Policy</h1>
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

export default ServicePolicy;
