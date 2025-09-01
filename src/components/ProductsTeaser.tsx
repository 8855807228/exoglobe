import React from 'react';
import TurmericImg from '../assets/Turmeric.jpeg';
import RedChilliImg from '../assets/Red chilli.jpeg';

const ProductsTeaser: React.FC = () => (
  <section className="products-teaser">
    <h2>Our Products</h2>
    <div className="product-highlights">
      <div className="product-item">
        <img src={TurmericImg} alt="Turmeric" />
        <h3>Turmeric</h3>
      </div>
      <div className="product-item">
        <img src={RedChilliImg} alt="Red Dried Chili" />
        <h3>Red Dried Chilies</h3>
      </div>
    </div>
    <a href="/products" className="cta-btn cta-accent">Explore Products</a>
  </section>
);

export default ProductsTeaser;
