import { Code2, ShoppingCart, Layers3, Cloud, Headphones, ArrowUpRight, MessageCircle } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { services } from '@/lib/company';
const icons = { code: Code2, cart: ShoppingCart, layers: Layers3, cloud: Cloud, support: Headphones };
const serviceFocus = ['DIGITAL PRESENCE', 'ONLINE SALES', 'CUSTOM TOOLS', 'CONNECTED SYSTEMS', 'LONG-TERM CARE'];
const serviceSlugs = ['business-websites', 'e-commerce-websites', 'custom-web-applications', 'cloud-integration', 'ongoing-support'] as const;
export function ServicesGrid() {
  return <div className="services-grid">{services.map(service => {
    const Icon = icons[service.icon];
    const index = Number(service.number) - 1;
    const slug = serviceSlugs[index] ?? serviceSlugs[0];
    return <article className={`service-item service-item-${index + 1}${index === 0 ? ' service-item-featured' : ''}`} key={service.name}>{index === 0 && <div className="service-feature-visual" aria-hidden="true"><div className="service-preview-window"><div className="service-preview-bar"><i /><i /><i /><span>YOUR BRAND, ONLINE</span></div><div className="service-preview-body"><div className="service-preview-copy"><small>MAKE A GREAT FIRST IMPRESSION</small><b /><b /><i /><span>DISCOVER MORE <ArrowUpRight size={10} /></span></div><div className="service-preview-shape"><span /><i /><b /></div></div></div><span className="service-preview-orb" /><span className="service-preview-tag">BUILT FOR YOUR BRAND</span></div>}<div className="service-item-top"><span className="service-icon-frame"><Icon size={25} strokeWidth={1.6} /></span><span className="service-number">{service.number}</span></div><span className="service-focus">{serviceFocus[index]}</span><h3>{service.name}</h3><p>{service.description}</p><div className="service-card-footer"><span>Explore service</span><span className="service-card-actions"><Link to="/services/$slug" params={{ slug }} className="service-card-action service-arrow-link" aria-label={`Details about ${service.name}`} title="View service details"><ArrowUpRight size={18} /></Link><Link to="/contact" className="service-card-action service-message-link" aria-label={`Contact us about ${service.name}`} title="Message us"><MessageCircle size={18} /></Link></span></div><span className="service-watermark" aria-hidden="true"><Icon /></span></article>;
  })}</div>;
}
