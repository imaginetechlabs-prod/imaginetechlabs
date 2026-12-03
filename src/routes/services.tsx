import { createFileRoute, Outlet, useLocation } from '@tanstack/react-router';
import { ArrowUpRight, Check, Compass, Code2, Rocket } from 'lucide-react';
import { company, pageHead } from '@/lib/company';
import { ServicesGrid } from '@/components/services-grid';
import { PageIntro, ContactBand, EmailAction, Reveal } from '@/components/site-shell';
export const Route = createFileRoute('/services')({ head: () => pageHead('Our services', 'Professional business websites from ¥8,000, e-commerce development, custom web applications, cloud integration, and ongoing support.'), component: Services });
function Services() {
  const location = useLocation();
  if (location.pathname !== '/services') return <Outlet />;

  return <div className="services-page">
    <PageIntro className="page-intro-brand" visual="services" eyebrow="WHAT WE DO" title="Built around your business." description="From a standout website to the systems behind it. We turn your business needs into technology that works." />

    <section className="section container services-list-section">
      <Reveal>
        <div className="services-page-overline"><span>CAPABILITIES</span><i /> <span>01—05</span></div>
        <ServicesGrid />
      </Reveal>
    </section>

    <section className="offer-band services-offer">
      <Reveal className="container offer-inner">
        <div><span className="eyebrow">A STRONG START, WITHOUT THE BIG PRICE TAG</span><h2>Your business deserves<br />a professional website.</h2><p>A better online presence starts with a conversation.</p><ul className="inline-checks"><li><Check size={16} />Built for your business</li><li><Check size={16} />Mobile-ready</li><li><Check size={16} />Ongoing support available</li></ul></div>
        <div className="offer-price"><span>BUSINESS WEBSITES FROM</span><strong>¥{company.websiteStartingPrice.toLocaleString('en-US')}</strong><EmailAction subject="Business website enquiry" label="Let's build your website" /><p>Tell us what you need for a tailored quote.<ArrowUpRight size={14} /></p></div>
      </Reveal>
    </section>

    <section className="section container services-process-section">
      <Reveal>
        <div className="section-heading"><span className="eyebrow">FROM IDEA TO IMPACT</span><h2>A clear path.<br /><em>A better result.</em></h2></div>
        <div className="process-grid">{[
          { title: 'Understand', text: 'We start with your business, your goals, and the people you serve.', note: 'Listen & map', icon: Compass },
          { title: 'Build', text: 'We design and develop a solution that fits your real-world needs.', note: 'Design & create', icon: Code2 },
          { title: 'Grow', text: 'Launch with confidence, with ongoing support to keep moving forward.', note: 'Launch & support', icon: Rocket },
        ].map((step, index) => { const StepIcon = step.icon; return <article className={`process-step service-process-step service-process-step-${index + 1}`} key={step.title}>
          <div className="service-process-top"><span className="service-process-number">0{index + 1} <i /> 03</span><span className="service-process-icon"><StepIcon /></span></div>
          <h3>{step.title}</h3><p>{step.text}</p>
          <div className="service-process-footer"><span>{step.note}</span><div className="service-step-progress"><i /></div></div>
        </article>; })}</div>
      </Reveal>
    </section>
    <ContactBand />
  </div>;
}
