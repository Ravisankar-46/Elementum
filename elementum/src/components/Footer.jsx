import React from 'react';
import './Footer.css';

const Footer = () => {
  const companyLinks = ['Home', 'Studio', 'Service', 'Blog'];
  const termsLinks = ['Privacy Policy', 'Terms & Conditions', 'Explore', 'Accessibility'];
  const socialLinks = ['Instagram', 'LinkedIn', 'Youtube', 'Twitter'];

  return (
    <footer className="footer">
      <div className="footer-divider"></div>
      
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-column">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="footer-link">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-heading">Terms & Policies</h4>
            <ul className="footer-links">
              {termsLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="footer-link">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-heading">Follow Us</h4>
            <ul className="footer-links">
              {socialLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="footer-link">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-heading">Terms & Policies</h4>
            <div className="footer-contact">
              <p>1498w Fluton ste, STE<br />2D Chicago, IL 63867.</p>
              <p className="footer-phone">(123) 456789000</p>
              <p className="footer-email">info@elementum.com</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
