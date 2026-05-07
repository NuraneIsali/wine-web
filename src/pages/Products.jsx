import { useState } from 'react';
import { Search, Filter, Star, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Products.css';

const Products = () => {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = ['All', 'Red Wine', 'White Wine', 'Rose', 'Sparkling'];
  
  const products = [
    {
      id: 1,
      name: 'Château Margaux 2015',
      type: 'Red Wine',
      region: 'Bordeaux, France', price: '$850.00', rating: 4.9,
      image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=400&h=500&fit=crop'
    },
    {
      id: 2,
      name: 'Domaine de la Romanée-Conti',
      type: 'Red Wine',
      region: 'Burgundy, France', price: '$1200.00', rating: 5.0,
      image: 'https://images.unsplash.com/photo-1585553616435-2dc0a54e271d?w=400&h=500&fit=crop'
    },
    {
      id: 3,
      name: 'Cloudy Bay Sauvignon Blanc',
      type: 'White Wine',
      region: 'Marlborough, NZ', price: '$85.00', rating: 4.7,
      image: 'https://images.unsplash.com/photo-1569919659476-f0852f6834b7?w=400&h=500&fit=crop'
    },
    {
      id: 4,
      name: 'Dom Pérignon Vintage 2012',
      type: 'Sparkling',
      region: 'Champagne, France', price: '$250.00', rating: 4.9,
      image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=400&h=500&fit=crop'
    },
    {
      id: 5,
      name: 'Whispering Angel Rose',
      type: 'Rose',
      region: 'Provence, France', price: '$45.00', rating: 4.6,
      image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&h=500&fit=crop'
    },
    {
      id: 6,
      name: 'Opus One 2019',
      type: 'Red Wine',
      region: 'Napa Valley, USA', price: '$385.00', rating: 4.8,
      image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=400&h=500&fit=crop'
    }
  ];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.type === activeCategory);

  return (
    <div className="products-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1>Our Cellar</h1>
          <p>Explore our exclusive collection of fine wines from around the world.</p>
        </div>
      </div>

      <div className="container products-container">
        {/* Sidebar Filter */}
        <aside className="products-sidebar">
          <div className="search-box">
            <input type="text" placeholder="Search wines..." />
            <Search className="search-icon" size={18} />
          </div>
          
          <div className="filter-section">
            <h3><Filter size={18} /> Categories</h3>
            <ul className="category-list">
              {categories.map(cat => (
                <li key={cat}>
                  <button 
                    className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="filter-section">
            <h3>Price Range</h3>
            <input type="range" min="0" max="2000" className="price-slider" />
            <div className="price-labels">
              <span>$0</span>
              <span>$2000+</span>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="products-main">
          <div className="products-toolbar">
            <span className="results-count">Showing {filteredProducts.length} results</span>
            <select className="sort-select">
              <option>Default Sorting</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Top Rated</option>
            </select>
          </div>

          <div className="catalog-grid">
            {filteredProducts.map(wine => (
              <div key={wine.id} className="catalog-card">
                <div className="catalog-image-wrap">
                  <img src={wine.image} alt={wine.name} />
                  <div className="catalog-actions">
                    <button className="icon-btn-circle" title="Add to Cart" onClick={() => addToCart(wine)}>
                      <ShoppingBag size={20} />
                    </button>
                  </div>
                </div>
                <div className="catalog-info">
                  <span className="catalog-type">{wine.type}</span>
                  <h3 className="catalog-name">{wine.name}</h3>
                  <div className="catalog-bottom">
                    <span className="catalog-price">{wine.price}</span>
                    <div className="catalog-rating">
                      <Star size={14} fill="var(--secondary)" color="var(--secondary)" />
                      <span>{wine.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
