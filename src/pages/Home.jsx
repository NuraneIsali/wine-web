import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Home.css';

const Home = () => {
  const { addToCart } = useCart();
  
  const featuredWines = [
    {
      id: 1,
      name: 'Château Margaux 2015',
      type: 'Red Wine',
      region: 'Bordeaux, France',
      price: '$850.00',
      image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=400&h=500&fit=crop',
      rating: 4.9
    },
    {
      id: 2,
      name: 'Domaine de la Romanée-Conti 2018',
      type: 'Red Wine',
      region: 'Burgundy, France',
      price: '$1200.00',
      image: 'https://images.unsplash.com/photo-1585553616435-2dc0a54e271d?w=400&h=500&fit=crop',
      rating: 5.0
    },
    {
      id: 3,
      name: 'Opus One 2019',
      type: 'Red Blend',
      region: 'Napa Valley, USA',
      price: '$385.00',
      image: 'https://images.unsplash.com/photo-1569919659476-f0852f6834b7?w=400&h=500&fit=crop',
      rating: 4.8
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <span className="hero-subtitle">Discover the extraordinary</span>
          <h1 className="hero-title">Experience the Art of Fine Wine</h1>
          <p className="hero-text">
            Curated collections from the world's most prestigious vineyards,
            brought directly to your cellar.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn hero-btn">Explore Collection</Link>
            <Link to="/about" className="btn btn-outline hero-btn-outline">Our Story</Link>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="featured section">
        <div className="container">
          <div className="section-header">
            <h2>Curated Selection</h2>
            <p>Our sommeliers' top picks for the season</p>
          </div>

          <div className="product-grid">
            {featuredWines.map(wine => (
              <div key={wine.id} className="product-card">
                <div className="product-image-container">
                  <img src={wine.image} alt={wine.name} className="product-image" />
                  <button className="add-to-cart-quick" onClick={() => addToCart(wine)}>Add to Cart</button>
                </div>
                <div className="product-info">
                  <span className="product-type">{wine.type} &bull; {wine.region}</span>
                  <h3 className="product-name">{wine.name}</h3>
                  <div className="product-meta">
                    <span className="product-price">{wine.price}</span>
                    <div className="product-rating">
                      <Star size={14} fill="var(--secondary)" color="var(--secondary)" />
                      <span>{wine.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="view-all-container">
            <Link to="/products" className="view-all-link">
              View All Wines <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="experience section">
        <div className="container experience-container">
          <div className="experience-image">
            <img src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&q=80" alt="Wine Tasting Setup" />
          </div>
          <div className="experience-content">
            <h2>The VinTage Experience</h2>
            <p>
              We believe that every bottle of wine tells a story—of the terroir, 
              the climate, and the passionate hands that crafted it. Our mission is 
              to connect wine lovers with these exceptional stories.
            </p>
            <p>
              Whether you are a seasoned collector or just beginning your journey,
              our carefully curated selection offers something extraordinary for every palate.
            </p>
            <ul className="experience-features">
              <li>✓ Authenticity Guaranteed</li>
              <li>✓ Climate-Controlled Shipping</li>
              <li>✓ Sommelier Consultations</li>
            </ul>
            <Link to="/about" className="btn" style={{ marginTop: '20px' }}>Learn More</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
