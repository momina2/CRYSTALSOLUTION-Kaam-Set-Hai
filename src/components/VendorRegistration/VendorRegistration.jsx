

import React, { useState, useEffect } from "react";
import "./VendorRegistration.css";

const VendorRegistration = () => {
  const [captchaText, setCaptchaText] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");

  // Generate captcha after component mounts
  useEffect(() => {
    const text = generateCaptcha();
    setCaptchaText(text);
  }, []);

  const refreshCaptcha = () => {
    const text = generateCaptcha();
    setCaptchaText(text);
    setCaptchaInput("");
  };

  const generateCaptcha = () => {
    return Math.random().toString(36).substring(2, 7).toUpperCase();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (captchaInput !== captchaText) {
      alert("Captcha is incorrect");
      generateCaptcha();
      return;
    }

    alert("Form submitted successfully!");
  };

  return (
    <div className="page-wrapper">
      <div className="vendor-card">
        <h2>Vendor Registration</h2>
        <p className="subtitle">
          Register as a service provider on Kaam Set Hai
        </p>

        <form className="vendor-form" onSubmit={handleSubmit}>
          <div className="info-box">
            {/* ================= COMPANY INFORMATION ================= */}
            <h3 className="section-title">Company Information</h3>

            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input type="text" />
              </div>

              <div className="form-group">
                <label>Contact No</label>
                <input type="text" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Address</label>
                <input type="text" />
              </div>

              <div className="form-group">
                <label>City</label>
                <input type="text" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group full-width">
                <label>Business Email</label>
                <input type="email" />
              </div>
            </div>
          </div>

          {/* ================= OWNER INFORMATION ================= */}
          <div className="info-box">
            <h3 className="section-title">Owner Information</h3>

            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input type="text" />
              </div>

              <div className="form-group">
                <label>Mobile</label>
                <input type="text" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group full-width">
                <label>Email</label>
                <input type="email" />
              </div>
            </div>
          </div>
          {/* ================= SERVICE DETAILS ================= */}
          <div className="form-row">
            <div className="form-group full-width">
              <label>Service Area</label>
              <input type="text" placeholder="e.g. DHA, Gulshan, Bahria Town" />
            </div>
          </div>

          <div className="services">
            <label className="services-title">Services You Provide</label>

            <div className="checkbox-row">
              <div className="checkbox-item">
                <input type="checkbox" />
                <span>AC Service & Maintenance</span>
              </div>

              <div className="checkbox-item">
                <input type="checkbox" />
                <span>Solar Service & Maintenance</span>
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group full-width">
              <label>Years of Experience</label>
              <select>
                <option>Select</option>
                <option>1–3 Years</option>
                <option>3–5 Years</option>
                <option>5+ Years</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group full-width">
              <label>Brief Description</label>
              <textarea placeholder="Tell us about your services..." />
            </div>
          </div>

          {/* ================= DOCUMENT + CAPTCHA (SAME ROW) ================= */}
         

          {/* DOCUMENT UPLOAD */}
          <div className="form-row">
            <div className="form-group full-width">
              <label>Upload Document (PDF only)</label>
              <input type="file" accept="application/pdf" />
            </div>
          </div>

          {/* CAPTCHA */}
          <div className="form-row">
            <div className="form-group full-width">
              <label>Captcha</label>

              <div className="captcha-wrapper">
                <input
                  type="text"
                  placeholder="Enter Captcha"
                  value={captchaInput}
                  onChange={(e) =>
                    setCaptchaInput(e.target.value.toUpperCase())
                  }
                />

                <div className="captcha-box">{captchaText}</div>

                <button
                  type="button"
                  className="captcha-refresh"
                  onClick={refreshCaptcha}
                  title="Refresh Captcha"
                >
                  ↻
                </button>
              </div>
            </div>
          </div>

          <button className="submit-btn">
            Request for Vendor Registration
          </button>
        </form>
      </div>
    </div>
  );
};

export default VendorRegistration;
