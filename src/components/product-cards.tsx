import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Boxes, ShoppingBag, Check } from 'lucide-react';
const inventory = { url: '/images/inventory.jpeg' };
const mart = { url: '/images/foreignmart.jpeg' };
export function ProductCards() {
  return <div className="product-grid">
    <Link to="/products/inventory" className="product-card product-card-inventory">
      <div className="product-image inventory-image">
        <img src={inventory.url} alt="Imagine Tech Labs business management system with POS, inventory, reports, and multilingual support" loading="lazy" />
        <span className="live-label"><i />LIVE PRODUCT</span>
        <div className="product-image-caption"><span>01 <i /> BUSINESS OPERATIONS</span><strong>One clear view<br />of your business.</strong></div>
      </div>
      <div className="product-card-body"><span className="product-category"><Boxes size={16} />BUSINESS MANAGEMENT</span><div className="product-card-title"><h3>One system.<br />Total control.</h3></div><p>Sales, stock, POS, and insights. Everything your business needs, working together.</p><div className="product-feature-list" aria-label="Key features"><span><i><Check /></i>Inventory &amp; POS</span><span><i><Check /></i>Multi-language</span><span><i><Check /></i>Cloud sync</span></div><div className="product-detail-link"><span>Explore platform</span><span className="round-arrow"><ArrowUpRight /></span></div></div>
    </Link>
    <Link to="/products/foreignmart" className="product-card product-card-foreignmart">
      <div className="product-image">
        <img src={mart.url} alt="ForeignMartHub online shop dashboard and business packages" loading="lazy" />
        <span className="live-label"><i />LIVE PRODUCT</span>
        <div className="product-image-caption"><span>02 <i /> DIGITAL COMMERCE</span><strong>Take your store<br />to more customers.</strong></div>
      </div>
      <div className="product-card-body"><span className="product-category"><ShoppingBag size={16} />E-COMMERCE PLATFORM</span><div className="product-card-title"><h3>ForeignMartHub.<br />Your shop, online.</h3></div><p>A global storefront for your local business. Sell smarter, reach further, grow together.</p><div className="product-feature-list" aria-label="Key features"><span><i><Check /></i>Online stores</span><span><i><Check /></i>11+ languages</span><span><i><Check /></i>Secure payments</span></div><div className="product-detail-link"><span>Explore platform</span><span className="round-arrow"><ArrowUpRight /></span></div></div>
    </Link>
  </div>;
}
