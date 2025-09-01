
import TurmericImg from '../assets/Turmeric.jpeg';
import TurmericPowderImg from '../assets/Turmeric Powder.jpeg';
import RedChilliImg from '../assets/Red chilli.jpeg';
import RedChilliPowderImg from '../assets/Redchilli powder.jpeg';
import BananaImg from '../assets/Banana.jpeg';
import IndianPicklesImg from '../assets/Indian pickles.jpeg';
import CurryPowderImg from '../assets/Curry  powder.jpeg';
import CurryLeavesImg from '../assets/Curry leaves and powder.jpeg';
import MoringaLeavesImg from '../assets/Moringa leaves.jpeg';
import AmlaImg from '../assets/Amla (gooseberry).jpeg';
import React from 'react';

const ProductsPage: React.FC = () => (
  <div className="products-page section">
    <div className="site-container">
      <h1>Our Products</h1>
      {/* Turmeric */}
      <section className="card">
        <h2>Turmeric (Curcuma longa)</h2>
        <div className="products-grid">
          <div className="product-tile">
            <img src={TurmericImg} alt="Turmeric" />
            <div className="product-title">Turmeric Fingers</div>
            <div className="product-meta">Curcumin: 3-5% | Moisture: &lt;12% | Oleoresin: 8-10%<br/>Uniform rhizomes, sun-dried, bright orange-yellow color.<br/>Anti-inflammatory, antioxidant, supports digestion, immunity, skin health.</div>
          </div>
          <div className="product-tile">
            <img src={TurmericPowderImg} alt="Turmeric Powder" />
            <div className="product-title">Turmeric Powder</div>
            <div className="product-meta">Finely ground, high curcumin, moisture &lt;10%.<br/>No artificial colors or preservatives.<br/>Grades: Salem, Erode, Rajapuri.</div>
          </div>
        </div>
      </section>

      {/* Red Chilly */}
      <section className="card" style={{marginTop:'1rem'}}>
        <h2>Red Chilly (Capsicum annum)</h2>
        <div className="products-grid">
          <div className="product-tile">
            <img src={RedChilliImg} alt="Red Chilly" />
            <div className="product-title">Red Chilly</div>
            <div className="product-meta">Heat: 40,000-50,000 SHU | Moisture: &lt;12%<br/>Deep red, uniform size.<br/>Rich in vitamins A & C, boosts metabolism, antioxidant.</div>
          </div>
          <div className="product-tile">
            <img src={RedChilliPowderImg} alt="Red Chilly Powder" />
            <div className="product-title">Red Chilly Powder</div>
            <div className="product-meta">Finely ground, strong aroma, moisture &lt;10%.<br/>Handpicked, traditional drying for intense flavor.</div>
          </div>
        </div>
      </section>

      {/* Banana */}
      <section className="card" style={{marginTop:'1rem'}}>
        <h2>Banana (Musa spp.)</h2>
        <div className="products-grid">
          <div className="product-tile">
            <img src={BananaImg} alt="Banana" />
            <div className="product-title">Banana</div>
            <div className="product-meta">Uniform, medium to large, bright yellow, ripe but firm.<br/>Rich in potassium, fiber, energy, vitamins.<br/>Harvested at peak ripeness for freshness.</div>
          </div>
        </div>
      </section>

      {/* Indian Pickles */}
      <section className="card" style={{marginTop:'1rem'}}>
        <h2>Indian Pickles (Lemon, Mango, Turmeric)</h2>
        <div className="products-grid">
          <div className="product-tile">
            <img src={IndianPicklesImg} alt="Indian Pickles" />
            <div className="product-title">Indian Pickles</div>
            <div className="product-meta">Fresh, seasonal fruits, natural fermentation, no artificial preservatives.<br/>Probiotic, antioxidant, digestive enzymes.<br/>Made by local women’s self-help groups.</div>
          </div>
        </div>
      </section>

      {/* Spice Powders */}
      <section className="card" style={{marginTop:'1rem'}}>
        <h2>Spice Powders (Various)</h2>
        <div className="products-grid">
          <div className="product-tile">
            <img src={CurryPowderImg} alt="Spice Powders" />
            <div className="product-title">Spice Powders</div>
            <div className="product-meta">Finely ground, strong aroma, moisture &lt;10%.<br/>Includes turmeric, red chili, coriander, cumin, and more.<br/>Antioxidant, antimicrobial, digestive benefits.</div>
          </div>
        </div>
      </section>

      {/* Curry Leaves */}
      <section className="card" style={{marginTop:'1rem'}}>
        <h2>Curry Leaves</h2>
        <div className="products-grid">
          <div className="product-tile">
            <img src={CurryLeavesImg} alt="Curry Leaves" />
            <div className="product-title">Curry Leaves</div>
            <div className="product-meta">Fresh or dried, bright green, free from dust and stems.<br/>Rich in antioxidants, vitamins A, B, C.<br/>Supports digestion, hair, and skin health.</div>
          </div>
        </div>
      </section>

      {/* Moringa */}
      <section className="card" style={{marginTop:'1rem'}}>
        <h2>Moringa (Drumstick Leaves)</h2>
        <div className="products-grid">
          <div className="product-tile">
            <img src={MoringaLeavesImg} alt="Moringa Leaves" />
            <div className="product-title">Moringa Leaves</div>
            <div className="product-meta">Dried leaves, powdered or whole, moisture &lt;8%.<br/>High in vitamins, minerals, antioxidants.<br/>Supports immunity, energy, anti-inflammatory health.</div>
          </div>
        </div>
      </section>

      {/* Amla */}
      <section className="card" style={{marginTop:'1rem'}}>
        <h2>Amla (Indian Gooseberry)</h2>
        <div className="products-grid">
          <div className="product-tile">
            <img src={AmlaImg} alt="Amla" />
            <div className="product-title">Amla</div>
            <div className="product-meta">Fresh or dried whole fruit/powder, moisture &lt;10%.<br/>Rich in vitamin C, antioxidants.<br/>Enhances immunity, digestion, skin health.</div>
          </div>
        </div>
      </section>
    </div>
  </div>
);

export default ProductsPage;
