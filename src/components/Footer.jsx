import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Footer = () => {
  return (
    <footer id="location" className="footer-sec">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <img src="/rcm-logo.png" alt="RCM Logo" className="footer-logo" />
            <h3 className="footer-brand-title">RCM Store Pick Up Center</h3>
            <p className="footer-desc">
              Your neighborhood distributor outlet providing 100% pure daily groceries and world-class health supplements.
              Come once, stay forever!
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Store Hours</h4>
            <div className="footer-contact-info">
              <div className="contact-detail-row">
                <Clock size={20} />
                <div className="contact-text-box">
                  <strong>Timings</strong>
                  <span>Mon - Sat: 9:00 AM - 8:00 PM</span>
                  <br />
                  <span>Sunday: 10:00 AM - 2:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Detailssss */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Our Location</h4>
            <div className="footer-contact-info">
              <div className="contact-detail-row">
                <MapPin size={20} />
                <div className="contact-text-box">
                  <strong>Pick Up Center Address</strong>
                  <span>Near Harjindra Palace, front of Peer Omar Shah, Bagichi Lakha Singh,Amritsar, Punjab - 143003</span>
                </div>
              </div>

              <div className="contact-detail-row">
                <Phone size={20} />
                <div className="contact-text-box">
                  <strong>Phone / WhatsApp</strong>
                  <span>+91 98148 25864</span>
                </div>
              </div>

              <div className="contact-detail-row">
                <Mail size={20} />
                <div className="contact-text-box">
                  <strong>Email</strong>
                  <span>simardeep1to9@gmail.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} RCM Store Pick Up Center - Amritsar. All Rights Reserved.</p>
          <p>Health Sahi Toh... Life Sahi...</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
