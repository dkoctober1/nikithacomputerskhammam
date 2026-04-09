import { MapPin, Phone, Mail, Send } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Info Section */}
          <div className="footer-info">
            <h3 className="footer-brand">Nikitha Computers</h3>
            <p className="footer-desc">
              Empowering the future through comprehensive IT and professional education.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <MapPin size={20} className="icon" />
                <span>Opposite Bhadradri Bank, Nehru Nagar, Khammam.</span>
              </div>
              <div className="contact-item">
                <Phone size={20} className="icon" />
                <div className="contact-links" style={{ display: 'flex', flexDirection: 'column' }}>
                  <a href="tel:7997514313">+91 7997514313</a>
                  <a href="tel:9440640196">+91 9440640196</a>
                  <a href="tel:8121737410">+91 8121737410</a>
                </div>
              </div>
              <div className="contact-item">
                <Mail size={20} className="icon" />
                <a href="mailto:Nikithacomputers99@gmail.com">info@nikithacomputers.edu</a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#legacy">Our Legacy</a></li>
              <li><a href="#courses">Courses</a></li>
              <li><a href="#director">Director's Desk</a></li>
              <li><a href="#gallery">Gallery</a></li>
            </ul>
          </div>

          {/* Contact Action */}
          <div className="footer-form-wrapper">
            <h4>Get In Touch</h4>
            <p style={{ color: '#d1d5db', marginBottom: '1.5rem', lineHeight: '1.6' }}>
              Have questions about our courses? Reach out to us directly on WhatsApp for quick answers!
            </p>
            <a
              href="https://wa.me/+919440640196?text=Hi%20Nikitha%20Computers%2C%20I%20am%20interested%20in%20joining%20a%20course.%20Please%20provide%20more%20details."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Send Message <Send size={16} />
            </a>
          </div>
        </div>

        {/* Map Integration */}
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15250.787687879207!2d80.1345!3d17.2472!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDE0JzUwLjAiTiA4MMKwMDgnMDQuMiJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Nikitha Computers Location Map"
          ></iframe>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Nikitha Computers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
