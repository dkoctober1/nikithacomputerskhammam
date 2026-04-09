import './Director.css';

const Director = () => {
  return (
    <section id="director" className="section">
      <div className="container">
        <h2 className="section-title">Director's Desk</h2>
        <div className="director-container">
          <div className="director-image-wrapper">
            <div className="img-container img-zoom director-img">
              {/* Placeholder for Director Photo */}
              <img src="director.jpg" alt="Director of Nikitha Computers" />
            </div>
            <div className="director-info-card">
              <h4>Mr. G.Satyaraj</h4>
              <p>Founder & Director</p>
            </div>
          </div>

          <div className="director-message">
            <div className="message-quote">"</div>
            <h3>Empowering the next generation of tech leaders.</h3>
            <p>
              Welcome to Nikitha Computers. When I started this institute, my vision was simple yet profound:
              to bridge the gap between theoretical knowledge and industry requirements. Over the years,
              we have transformed this vision into reality, proudly mentoring thousands of students.
            </p>
            <p>
              We believe that every student has the potential to achieve greatness in the IT and professional world.
              Our commitment is to provide a nurturing environment, expert instruction, and the latest technological resources
              to help you reach your goals. Your success is our ultimate legacy.
            </p>
            <div className="director-signature">
              <span className="signature-text">G.Satyaraj</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Director;
