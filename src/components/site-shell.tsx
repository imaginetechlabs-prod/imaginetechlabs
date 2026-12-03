import { Link, useLocation } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowUp, Menu, X, Mail, MessageCircle, ArrowRight, Sun, Moon, Code2, Cloud, Users, Lightbulb, Workflow, Layers3, Store, Sparkles, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';
const logo = { url: '/images/logo.jpeg' };
import { company } from '@/lib/company';

const navigation = [{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: 'Products', to: '/products' }, { label: 'About us', to: '/about' }] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const location = useLocation();
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [location.pathname]);
  useEffect(() => {
    const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    setTheme(current);
  }, []);
  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem('imagine-theme', next);
    setTheme(next);
  };
  return <header className="site-header"><div className="container header-inner">
    <Link to="/" aria-label="Imagine Tech Labs home" className="logo-link"><img src={logo.url} alt="Imagine Tech Labs" width="144" height="63" /></Link>
    <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(item => <Link key={item.to} to={item.to} activeProps={{ className: 'active' }} activeOptions={{ exact: item.to === '/' }}>{item.label}</Link>)}</nav>
    <Button variant="ghost" size="icon" className="theme-toggle" aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} onClick={toggleTheme}>{theme === 'light' ? <Moon /> : <Sun />}</Button>
    <Button asChild className="header-contact"><Link to="/contact">Let's talk <ArrowUpRight /></Link></Button>
    <Button variant="ghost" size="icon" className="mobile-menu-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
  </div>{open && <nav className="mobile-nav" aria-label="Mobile navigation">{navigation.map(item => <Link key={item.to} to={item.to} activeProps={{ className: 'active' }} activeOptions={{ exact: item.to === '/' }}>{item.label}</Link>)}</nav>}</header>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="container"><div className="footer-top"><div><Link to="/" className="logo-link"><img src={logo.url} alt="Imagine Tech Labs" width="144" height="63" /></Link><p>Good ideas. Better technology.<br />Built for your next chapter.</p></div><div className="footer-links"><span className="eyebrow">EXPLORE</span><Link to="/services">Services</Link><Link to="/products">Our products</Link><Link to="/about">About Imagine</Link></div><div className="footer-links"><span className="eyebrow">SAY HELLO</span><a href={`mailto:${company.email}`}>{company.email} <ArrowUpRight size={14} /></a><a href={company.phoneHref}>{company.phone}</a><Link to="/contact">Start a conversation <ArrowUpRight size={14} /></Link></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Imagine Tech Labs. All rights reserved.</span><span>Innovate <i /> Build <i /> Grow</span></div></div></footer>;
}

export function FloatingActions() {
  return <div className="floating-actions" aria-label="Quick actions">
    <a className="floating-action whatsapp-action" href="https://wa.me/94764578547" target="_blank" rel="noreferrer" aria-label="Chat with Imagine Tech Labs on WhatsApp" title="Chat on WhatsApp"><MessageCircle aria-hidden="true" /></a>
    <button className="floating-action scroll-top-action" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Scroll to top" title="Scroll to top"><ArrowUp aria-hidden="true" /></button>
  </div>;
}

export function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = element.current;
    if (!node || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add('is-visible');
        observer.unobserve(node);
      }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={element} className={`reveal ${className}`}>{children}</div>;
}

export function ContactBand() {
  return <section className="contact-band"><Reveal className="container contact-band-inner"><div><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Have an idea?<br />Let's make it <em>real.</em></h2></div><Button asChild size="lg"><Link to="/contact">Start a conversation <ArrowUpRight /></Link></Button></Reveal></section>;
}

type PageIntroVisual = 'services' | 'products' | 'about' | 'contact';
export function PageIntro({ eyebrow, title, description, className = '', visual }: { eyebrow: string; title: string; description: string; className?: string; visual?: PageIntroVisual }) {
  return <section className={`page-intro ${className}${visual ? ' page-intro-with-visual' : ''}`}><Reveal className="container page-intro-inner"><div className="page-intro-copy"><div className="eyebrow"><span className="tiny-dot" />{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{visual && <div className={`page-intro-visual page-intro-visual-${visual}`} aria-hidden="true">
    {visual === 'services' && <div className="service-art"><div className="service-art-halo" /><div className="service-art-window"><div className="service-art-top"><i /><i /><i /><span>YOUR BUSINESS, IN SYNC</span></div><div className="service-art-layout"><div className="service-art-sidebar"><b /><i /><i /><i /><i /></div><div className="service-art-content"><div className="service-art-heading"><span /><b /><i /></div><div className="service-art-panels"><div><Code2 /><i /><i /><i /></div><div><Cloud /><i /><i /></div><div><Workflow /><i /><i /></div></div><div className="service-art-flow"><span>IDEA</span><b /><span>BUILD</span><b /><span>GROW</span></div></div></div></div><div className="service-art-stamp"><Sparkles /><span>MADE<br />FOR YOU</span></div></div>}
    {visual === 'products' && <div className="product-art"><div className="product-art-glow" /><div className="product-art-card"><div className="product-art-top"><span><b /> GOOD MORNING</span><i>•••</i></div><div className="product-art-title">Your business<br />at a glance.</div><div className="product-art-metrics"><div><small>ORDERS</small><strong>128</strong><span>↗ 18%</span></div><div><small>REVENUE</small><strong>$8.4k</strong><span>↗ 12%</span></div></div><div className="product-art-chart"><div className="product-art-chart-label"><span>THIS WEEK</span><b>+24.8%</b></div><svg viewBox="0 0 320 85" role="presentation"><defs><linearGradient id="productArea" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#31D6BD" stopOpacity=".45"/><stop offset="1" stopColor="#31D6BD" stopOpacity="0"/></linearGradient></defs><path d="M0 68 C30 63 37 43 68 50 S106 64 134 39 S175 46 198 26 S240 40 260 17 S295 27 320 4 V85 H0Z" fill="url(#productArea)"/><path d="M0 68 C30 63 37 43 68 50 S106 64 134 39 S175 46 198 26 S240 40 260 17 S295 27 320 4" fill="none" stroke="#31D6BD" strokeWidth="3" strokeLinecap="round"/></svg></div></div><div className="product-art-badge product-art-badge-store"><Store /><span>ONLINE<br />STORE</span></div><div className="product-art-badge product-art-badge-stack"><Layers3 /><span>ONE<br />PLATFORM</span></div><div className="product-art-orb product-art-orb-one"/><div className="product-art-orb product-art-orb-two"/></div>}
    {visual === 'about' && <div className="about-art"><div className="about-art-sun"/><svg className="about-art-ribbon" viewBox="0 0 460 340" fill="none"><path d="M48 251C91 102 155 60 221 131C280 194 321 255 410 83" stroke="url(#ribbon)" strokeWidth="31" strokeLinecap="round"/><defs><linearGradient id="ribbon" x1="48" y1="170" x2="410" y2="170"><stop stopColor="#FF9B62"/><stop offset=".47" stopColor="#8A76F8"/><stop offset="1" stopColor="#32CDB7"/></linearGradient></defs></svg><div className="about-art-tile about-art-tile-one"><Lightbulb /><span>IMAGINE</span></div><div className="about-art-tile about-art-tile-two"><Code2 /><span>MAKE</span></div><div className="about-art-tile about-art-tile-three"><Rocket /><span>MOVE FORWARD</span></div><div className="about-art-note"><Users /><span>Good work starts<br />with good people.</span></div><div className="about-art-spark">✳</div><div className="about-art-spark about-art-spark-two">✳</div></div>}
    {visual === 'contact' && <div className="contact-art"><div className="contact-art-orbit contact-art-orbit-one"/><div className="contact-art-orbit contact-art-orbit-two"/><div className="contact-art-card"><div className="contact-art-card-top"><span><MessageCircle /></span><small>LET'S START A CONVERSATION</small><i /></div><h2>Good ideas<br />start with a hello.</h2><div className="contact-art-message"><span><Mail /></span><div><b>Tell us what you have in mind</b><small>We’ll help you find the next step.</small></div><ArrowUpRight /></div><div className="contact-art-dots"><i/><i/><i/></div></div><div className="contact-art-badge"><span className="contact-art-live-dot"/> READY WHEN YOU ARE</div></div>}
  </div>}</Reveal></section>;
}

export function EmailAction({ subject, label = 'Get in touch' }: { subject: string; label?: string }) {
  return <Button asChild size="lg"><a href={`mailto:${company.email}?subject=${encodeURIComponent(subject)}`}>{label}<Mail /></a></Button>;
}

export function TextLink({ to, children }: { to: '/services' | '/products' | '/contact' | '/about' | '/products/inventory' | '/products/foreignmart'; children: React.ReactNode }) {
  return <Button variant="link" asChild className="text-link"><Link to={to}>{children}<ArrowRight /></Link></Button>;
}
