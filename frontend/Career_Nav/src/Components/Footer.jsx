import React from "react";
import "./Footer.css";
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footerTop">
        <div className="footerBrand">
          <p className="footerLogo">NaviAI</p>
          <p className="footerTagline">
            Your career journey, powered by AI. Discover your skills, identify
            gaps, and build a personalized learning roadmap.
          </p>
        </div>

        <div className="footerColumn">
          <p className="footerHeading">Quick Links</p>
          <ul className="footerList">
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#how-it-works">How It Works</a>
            </li>
            <li>
              <a href="#features">Features</a>
            </li>
          </ul>
        </div>

        <div className="footerColumn">
          <p className="footerHeading">Useful Links</p>
          <ul className="footerList">
            <li>
              <a href="#about">About Us</a>
            </li>
            <li>
              <a href="#privacy">Privacy Policy</a>
            </li>
            <li>
              <a href="#terms">Terms &amp; Conditions</a>
            </li>
          </ul>
        </div>

        <div className="footerColumn">
          <p className="footerHeading">Contact</p>
          <p className="footerText">Contact information coming soon.</p>
        </div>
      </div>

      <div className="footerBottom">
        <p>© 2026 NaviAI. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
