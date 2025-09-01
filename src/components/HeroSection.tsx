import React from 'react';
import TurmericImg from '../assets/Turmeric.jpeg';
import RedChilliImg from '../assets/Red chilli.jpeg';

const HeroSection: React.FC = () => (
  <section className="hero-section">
    <div className="site-container hero-inner">
      <div className="hero-card">
        <div className="hero-kicker">Premium Indian Spices</div>
        <h2 className="hero-title">Delivering Indian Spices to the World</h2>
        <p className="hero-sub">High-quality turmeric and red dried chilies sourced directly from Indian farms.</p>
        <div className="hero-actions">
          <a href="/about" className="cta-btn cta-primary">Send Inquiry</a>
          <a href="/products" className="cta-btn cta-ghost">Explore Products</a>
        </div>
      </div>
      <div className="hero-image" style={{display: 'flex', gap: '1.5rem'}}>
        <img src={TurmericImg} alt="Turmeric" style={{width: '210px', height: '210px', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 8px 32px rgba(233,78,27,0.10)'}} />
        <img src={RedChilliImg} alt="Red Dried Chili" style={{width: '210px', height: '210px', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 8px 32px rgba(233,78,27,0.10)'}} />
      </div>
    </div>
  </section>
);

export default HeroSection;
