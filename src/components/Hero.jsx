import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1>Master the Future of Technology at <span className="text-primary">Nikitha Computers</span></h1>
          <p className="hero-subtitle">
            Khammam's premier institute for programming, database management, multimedia design, and professional engineering software.
          </p>
          <div className="hero-buttons">
            <a href="#courses" className="btn btn-primary">
              Explore Courses <ArrowRight size={20} />
            </a>
            <a href="#contact" className="btn btn-outline">
              Join Us Today
            </a>
          </div>
        </div>
        
        <div className="hero-image-wrapper">
          <div className="hero-image img-container img-zoom">
            <img 
              src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Programming code on screen representing Nikitha Computers" 
            />
            <div className="experience-badge">
              <span className="years">Excellence</span>
              <span className="text">in Education</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
