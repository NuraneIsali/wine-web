import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="page-header">
        <div className="container">
          <h1>Our Story</h1>
          <p>A heritage of passion, deeply rooted in the finest vineyards.</p>
        </div>
      </div>

      <div className="container about-container">
        <div className="about-grid">
          <div className="about-text">
            <h2 className="section-title">A Tradition of Excellence</h2>
            <p className="lead-text">
              Founded in 1998, VinTage began with a simple mission: to curate the world's most exceptional wines and share them with those who truly appreciate the art of winemaking.
            </p>
            <p>
              What started as a small family cellar in the heart of Bordeaux has grown into an international boutique. We travel the globe, forging relationships with master viticulturists and hidden estate vineyards, ensuring that every bottle we offer represents the pinnacle of its region.
            </p>
            <p>
              Our team of master sommeliers carefully tastes and selects each wine, ensuring authenticity, provenance, and unsurpassed quality. We don't just sell wine; we deliver an experience, a memory waiting to be uncorked.
            </p>
          </div>
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1543682704-15adeb008ac4?w=800&q=80" alt="Vineyard" className="rounded-img" />
          </div>
        </div>

        <div className="stats-container">
          <div className="stat-box">
            <h3>25+</h3>
            <p>Years of Heritage</p>
          </div>
          <div className="stat-box">
            <h3>500+</h3>
            <p>Curated Varietals</p>
          </div>
          <div className="stat-box">
            <h3>12</h3>
            <p>Partner Countries</p>
          </div>
          <div className="stat-box">
            <h3>5</h3>
            <p>Master Sommeliers</p>
          </div>
        </div>

        <div className="cta-section">
          <h2>Ready to taste the excellence?</h2>
          <p>Join our exclusive club and get access to limited edition releases.</p>
          <div className="cta-buttons">
            <Link to="/products" className="btn">Shop Collection</Link>
            <Link to="/register" className="btn btn-outline">Join the Club</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
