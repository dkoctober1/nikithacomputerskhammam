import { useState, useEffect } from 'react';
import './Legacy.css';

const Legacy = () => {
  const legacyImages = [
    "/Legacy/WhatsApp Image 2026-04-08 at 22.55.52 (4).jpeg",
    "/Legacy/WhatsApp Image 2026-04-08 at 22.55.52 (5).jpeg",
    "/Legacy/WhatsApp Image 2026-04-08 at 22.55.52 (6).jpeg",
    "/Legacy/WhatsApp Image 2026-04-08 at 22.55.53 (1).jpeg",
    "/Legacy/WhatsApp Image 2026-04-08 at 22.55.53 (2).jpeg",
    "/Legacy/WhatsApp Image 2026-04-08 at 22.55.53 (3).jpeg",
    "/Legacy/WhatsApp Image 2026-04-08 at 22.55.53 (4).jpeg",
    "/Legacy/WhatsApp Image 2026-04-08 at 22.55.53 (5).jpeg",
    "/Legacy/WhatsApp Image 2026-04-08 at 22.55.53.jpeg"
  ];
  
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prevIdx) => (prevIdx + 1) % legacyImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="legacy" className="section bg-gray">
      <div className="container">
        <h2 className="section-title">Our Legacy</h2>
        <div className="legacy-grid">
          <div className="legacy-content">
            <h3>A Tradition of Excellence in Khammam</h3>
            <p>
              Since our inception, Nikitha Computers has been at the forefront of technical education in Khammam. 
              We have dedicated ourselves to empowering countless students with the skills required to thrive in the modern tech landscape.
            </p>
            <p>
              Our comprehensive curriculum is designed by industry experts, ensuring that you receive practical, 
              hands-on experience. From programming languages to advanced engineering software, we offer a 
              learning environment that fosters innovation and career growth.
            </p>
            <ul className="feature-list">
              <li>✓ State-of-the-art Computer Labs</li>
              <li>✓ Experienced Faculty</li>
              <li>✓ Career Guidance & Placement Support</li>
              <li>✓ Comprehensive Study Material</li>
            </ul>
          </div>
          
          <div className="legacy-slideshow">
            <div className="slideshow-container">
              {legacyImages.map((src, idx) => (
                <div 
                  key={idx} 
                  className={`slide ${idx === currentIdx ? 'active' : ''}`}
                >
                  <img src={src} alt={`Legacy Photo ${idx + 1}`} />
                </div>
              ))}
            </div>
            <div className="slideshow-dots">
              {legacyImages.map((_, idx) => (
                <span 
                  key={idx} 
                  className={`dot ${idx === currentIdx ? 'active' : ''}`}
                  onClick={() => setCurrentIdx(idx)}
                ></span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Legacy;
