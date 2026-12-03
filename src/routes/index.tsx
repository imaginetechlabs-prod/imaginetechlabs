import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowDown, ArrowRight, ArrowUpRight, Asterisk, Cloud, Code2, Compass, Headphones, Sparkles, TrendingUp, Workflow } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductCards } from '@/components/product-cards';
import { ServicesGrid } from '@/components/services-grid';
import { ContactBand, TextLink, Reveal } from '@/components/site-shell';
import { pageHead } from '@/lib/company';

const technology = { url: '/images/technology-transparent.png' };
const steps = [
  { number: '01', title: 'Discover', text: 'We learn how your business works, what is slowing it down, and where technology can make a difference.', outcome: 'A clear direction', icon: Compass },
  { number: '02', title: 'Design & build', text: 'We turn the right ideas into a clear, useful product with your people and customers in mind.', outcome: 'Made for real work', icon: Code2 },
  { number: '03', title: 'Keep moving', text: 'We launch, support, and improve the software as your business grows and changes.', outcome: 'Support that stays', icon: TrendingUp },
];

export const Route = createFileRoute('/')({
  head: () => pageHead('Imagine Tech Labs — Technology for what’s next', 'Imagine Tech Labs designs and builds software, business systems, digital products, and connected experiences for growing businesses.'),
  component: Index,
});

function Index() {
  const ticker = ['Software that works harder', 'Ideas into products', 'Connected business systems', 'Built for what’s next'];

  return <>
    <section className="home-hero">
      <div className="hero-grid container">
        <Reveal className="hero-copy">
          <div className="eyebrow hero-kicker"><span className="tiny-dot" />IMAGINE TECH LABS <span className="kicker-divider">/</span> DIGITAL PRODUCT STUDIO</div>
          <h1>Imagine what’s next.<br /><em>Then build it.</em></h1>
          <p className="hero-description">We turn ambitious ideas into useful software, connected business systems, and digital experiences made to move your business forward.</p>
          <div className="hero-actions">
            <Button asChild size="lg"><Link to="/contact">Build with us <ArrowUpRight /></Link></Button>
            <Button asChild variant="outline" size="lg"><Link to="/services">Explore what we do <ArrowRight /></Link></Button>
          </div>
          <div className="hero-trust-row">
            <div className="trust-icons"><span><Code2 /></span><span><Cloud /></span><span><Headphones /></span></div>
            <p><strong>From first sketch to launch day.</strong><br />A technology partner for the whole journey.</p>
          </div>
        </Reveal>

        <div className="hero-stage" aria-label="Abstract technology sculpture surrounded by animated interface details">
          <div className="stage-glow" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="stage-crosshair crosshair-one" /><div className="stage-crosshair crosshair-two" />
          <img className="hero-art" src={technology.url} alt="Interlocking teal glass and titanium technology sculpture" fetchPriority="high" />
          <div className="floating-card system-card"><span className="status-pulse" /> SYSTEMS ONLINE <span className="system-bars"><i /><i /><i /><i /><i /></span></div>
          <div className="floating-card build-card"><div className="build-icon"><Workflow /></div><div><span>FROM IDEA TO IMPACT</span><strong>Build something meaningful.</strong></div><ArrowUpRight className="build-arrow" /></div>
          <div className="stage-index" aria-label="Our approach: discover, design and build, then keep moving"><span>01 Discover</span><i /><span>02 Design &amp; build</span><i /><span>03 Keep moving</span></div>
        </div>
      </div>
      <div className="hero-bottom container"><span>GOOD TECHNOLOGY MAKES ROOM FOR BIGGER IDEAS</span><a href="#capabilities" aria-label="Scroll to capabilities"><ArrowDown /></a><span className="hero-bottom-right">SCROLL TO EXPLORE <i /></span></div>
      <div className="hero-grid-overlay" aria-hidden="true" />
    </section>

    <div className="marquee-band" aria-hidden="true"><div className="marquee-track">{[...ticker,...ticker,...ticker,...ticker].map((item,index) => <span key={`${item}-${index}`}>{item}<Asterisk size={15} /></span>)}</div></div>

    <section className="section container capability-section" id="capabilities">
      <Reveal>
        <div className="section-heading-row"><div className="section-heading"><span className="eyebrow"><span className="section-index">01</span> OUR CAPABILITIES</span><h2>Technology, shaped<br />around your ambition.</h2><p>We bring strategy, design, engineering, and long-term support together to solve the challenges that matter.</p></div><TextLink to="/services">Explore our services</TextLink></div>
        <div className="services-page capability-service-grid"><ServicesGrid /></div>
      </Reveal>
    </section>

    <section className="products-section">
      <div className="section container"><Reveal>
        <div className="section-heading-row"><div className="section-heading"><span className="eyebrow"><span className="section-index">02</span> OUR DIGITAL PRODUCTS</span><h2>Built from real needs.<br /><em>Ready for what’s next.</em></h2><p>Purposeful platforms that help businesses run with clarity and reach new customers.</p></div><TextLink to="/products">Meet our products</TextLink></div>
        <ProductCards />
      </Reveal></div>
    </section>

    <section className="process-section">
      <div className="container section"><Reveal>
        <div className="section-heading process-heading"><span className="eyebrow"><span className="section-index">03</span> HOW WE WORK</span><h2>Big outcomes.<br /><em>Built step by step.</em></h2><p>Clear thinking, thoughtful craft, and a close partnership at every stage.</p></div>
        <div className="process-grid">{steps.map((step) => { const StepIcon = step.icon; return <article className="process-step" key={step.number}><div className="process-step-top"><span className="process-number">{step.number}</span><div className="process-orbit"><StepIcon /></div><span className="process-step-connector" /></div><h3>{step.title}</h3><p>{step.text}</p><div className="process-outcome"><span />{step.outcome}</div></article>; })}</div>
      </Reveal></div>
    </section>

    <section className="section container about-preview">
      <Reveal><div className="about-preview-label"><span className="eyebrow"><span className="section-index">04</span> THE PEOPLE BEHIND THE POSSIBILITIES</span></div><h2><span className="about-title-line"><span className="about-spark"><Sparkles /></span><span>Technology is what we do.</span></span><span className="about-title-subline"><em>Your growth is why.</em></span></h2></Reveal>
      <Reveal><p>We’re Imagine Tech Labs, a software company focused on making technology useful for your business. We turn everyday challenges into thoughtful digital solutions that give teams more clarity and companies more room to grow.</p><TextLink to="/about">Get to know us</TextLink><div className="about-numbers"><div><strong>05</strong><span>Connected services</span></div><div><strong>02</strong><span>Live products</span></div><div><strong>∞</strong><span>Possibilities ahead</span></div></div></Reveal>
    </section>

    <ContactBand />
  </>;
}
