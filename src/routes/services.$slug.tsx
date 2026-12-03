import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, Check, MessageCircle, Compass, PencilRuler, Rocket, Globe2, ShoppingCart, Layers3, CloudCog, LifeBuoy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/site-shell';
import { pageHead } from '@/lib/company';

const detailBySlug = {
  'business-websites': {
    title: 'Business websites', eyebrow: 'SERVICE 01 / DIGITAL PRESENCE', summary: 'A thoughtful website helps the right people understand what you do and take the next step.',
    overview: 'We shape the site around your business, your customers, and the questions people need answered before they get in touch. From the page structure and visual direction to the small details that build trust, each part has a clear job.',
    goal: 'Turn your website into a clear, credible first point of contact.', bestFor: 'New businesses, growing teams, and companies ready to replace an outdated website.', icon: Globe2,
    includes: ['Page structure based on your services and customer journey', 'Responsive layouts for phones, tablets, and desktop', 'Contact, enquiry, or appointment forms where useful', 'Clear calls to action and straightforward navigation', 'Search-friendly page titles, headings, and content structure', 'Launch handover and optional ongoing improvements'],
    steps: [{ title: 'Plan the pages', text: 'We clarify your audience, key messages, and what visitors should do next.' }, { title: 'Design and build', text: 'We create the visual direction and develop responsive, accessible pages.' }, { title: 'Review and launch', text: 'You review the site, we make agreed refinements, and prepare it for launch.' }],
  },
  'e-commerce-websites': {
    title: 'E-commerce websites', eyebrow: 'SERVICE 02 / ONLINE SALES', summary: 'Give customers an easy path from discovering a product to placing an order.',
    overview: 'An online store needs to work for both shoppers and the people running it. We plan the storefront, product information, checkout, and everyday management together so the experience feels clear at every step.',
    goal: 'Make it easy to browse, buy, and manage your online shop.', bestFor: 'Retailers, makers, and established businesses expanding into online sales.', icon: ShoppingCart,
    includes: ['Storefront and product category structure', 'Product pages with useful images and details', 'Cart and checkout flow suited to your sales process', 'Payment, delivery, and notification integrations scoped to your needs', 'Order and catalogue management tools', 'Mobile shopping experience and launch support'],
    steps: [{ title: 'Map the store', text: 'We define the catalogue, product options, delivery needs, and purchase flow.' }, { title: 'Build the experience', text: 'We shape the storefront and connect the tools your shop needs.' }, { title: 'Test real orders', text: 'We walk through shopping and order handling before launch.' }],
  },
  'custom-web-applications': {
    title: 'Custom web applications', eyebrow: 'SERVICE 03 / CUSTOM SOFTWARE', summary: 'When off-the-shelf tools do not fit, build software around the way your team actually works.',
    overview: 'We start with the real workflow, including the handoffs, repeated tasks, and information your team depends on. Then we design and build a focused application that helps people do that work with less friction.',
    goal: 'Replace awkward workarounds with a system shaped for your process.', bestFor: 'Teams managing complex workflows, internal tools, or customer-facing services.', icon: Layers3,
    includes: ['Workflow discovery and requirements mapping', 'Role-based screens and permissions', 'Dashboards, forms, and structured data flows', 'Integrations with existing services where practical', 'Iterative prototypes and review checkpoints', 'Deployment guidance and a maintainable handover'],
    steps: [{ title: 'Understand the workflow', text: 'We map users, tasks, information, and the points that cause friction.' }, { title: 'Prototype and build', text: 'We validate the key screens, then build the agreed scope in useful increments.' }, { title: 'Launch and refine', text: 'We support rollout and prioritize refinements using real team feedback.' }],
  },
  'cloud-integration': {
    title: 'Cloud integration', eyebrow: 'SERVICE 04 / CONNECTED SYSTEMS', summary: 'Connect the tools your business relies on and make information easier to access and maintain.',
    overview: 'Disconnected tools create duplicated effort and uncertainty. We review how your systems exchange information, identify practical integration options, and help establish a setup your team can understand and manage.',
    goal: 'Keep the right information flowing between the tools you use.', bestFor: 'Businesses using multiple platforms or moving processes and applications to cloud services.', icon: CloudCog,
    includes: ['Review of current systems and data handoffs', 'Integration planning based on business priorities', 'Cloud setup or migration assistance within the agreed scope', 'Secure access and account-role planning', 'Data synchronization and failure-path considerations', 'Documentation and operational handover'],
    steps: [{ title: 'Review the setup', text: 'We identify systems, data owners, dependencies, and current pain points.' }, { title: 'Connect carefully', text: 'We configure and validate the agreed connections in manageable stages.' }, { title: 'Hand over clearly', text: 'We document how the setup works and what to check when needs change.' }],
  },
  'ongoing-support': {
    title: 'Ongoing support', eyebrow: 'SERVICE 05 / LONG-TERM PARTNERSHIP', summary: 'Keep your website or software dependable as your business, team, and needs change.',
    overview: 'Launch is the start of real-world use. We can stay involved to help your team resolve issues, make improvements, and plan the next useful change, with priorities and response expectations agreed up front.',
    goal: 'Have a reliable technology partner after launch day.', bestFor: 'Businesses that want ongoing help maintaining or improving their digital tools.', icon: LifeBuoy,
    includes: ['A clear way to report issues and request changes', 'Bug investigation and fixes within the agreed support scope', 'Content, feature, or workflow improvements', 'Routine review of dependencies and site health', 'Advice on priorities and upcoming technical needs', 'Knowledge sharing for your team'],
    steps: [{ title: 'Agree the support scope', text: 'We review your system and define priorities, responsibilities, and communication.' }, { title: 'Resolve and improve', text: 'We work through issues and planned updates with clear status and next steps.' }, { title: 'Review what is next', text: 'We check progress together and adjust priorities as the business evolves.' }],
  },
} as const;

type ServiceSlug = keyof typeof detailBySlug;
export const Route = createFileRoute('/services/$slug')({
  head: ({ params }) => {
    const service = detailBySlug[params.slug as ServiceSlug];
    return pageHead(service?.title ?? 'Service details', service?.summary ?? 'Learn more about services from Imagine Tech Labs.');
  },
  component: ServiceDetail,
});

function ServiceDetail() {
  const { slug } = Route.useParams();
  const service = detailBySlug[slug as ServiceSlug];
  if (!service) return <main className="section container service-not-found"><h1>We couldn't find that service.</h1><Link to="/services">Back to all services <ArrowRight size={16} /></Link></main>;
  const ServiceIcon = service.icon;
  return <main className="service-detail-page">
    <section className="service-detail-hero">
      <div className="container breadcrumb"><Link to="/services"><ArrowLeft size={16} />All services</Link></div>
      <div className="container service-detail-hero-inner">
        <Reveal className="service-detail-hero-copy"><div className="eyebrow"><span className="tiny-dot" />{service.eyebrow}</div><h1>{service.title}</h1><p>{service.summary}</p><div className="service-detail-hero-links"><Link to="/contact">Discuss your project <ArrowRight size={16} /></Link><span>Made around your business</span></div></Reveal>
        <Reveal className="service-detail-hero-art"><img src="/images/services.jpeg" alt="Business website displayed across laptop and mobile screens" /><div className="service-detail-art-label"><ServiceIcon /><span><b>DESIGNED FOR REAL WORK</b><small>{service.title} · Imagine Tech Labs</small></span></div><div className="service-detail-art-index">IDEA <i /> BUILD <i /> GROW</div></Reveal>
      </div>
    </section>
    <Reveal className="container service-detail-overview"><div className="service-detail-overview-copy"><span className="eyebrow">A SOLUTION WITH A PURPOSE</span><h2>{service.goal}</h2><p>{service.overview}</p></div><aside className="service-detail-outcome"><span>THE RIGHT FIT</span><div className="service-detail-outcome-icon"><ServiceIcon /></div><h3>For teams ready to move forward.</h3><p>{service.bestFor}</p><div className="service-detail-outcome-accent" /></aside></Reveal>
    <section className="section container service-detail-includes"><Reveal><div className="section-heading"><span className="eyebrow">WHAT WE CAN HELP WITH</span><h2>Thought through. Built for real use.</h2><p>We shape the final scope around your goals, existing tools, and the people who will use it.</p></div><div className="service-detail-includes-grid">{service.includes.map((item, index) => <div className="service-detail-include" key={item}><span>0{index + 1}</span><Check size={17} /><p>{item}</p></div>)}</div></Reveal></section>
    <section className="service-detail-approach"><div className="container"><Reveal><div className="section-heading"><span className="eyebrow">HOW WE'LL WORK TOGETHER</span><h2>Clear steps.<br />No black box.</h2></div><div className="service-detail-steps">{service.steps.map((step, index) => { const StepIcon = [Compass, PencilRuler, Rocket][index] ?? Rocket; return <article key={step.title}><span className="service-detail-step-number">0{index + 1}</span><div className="service-detail-step-icon"><StepIcon /></div><h3>{step.title}</h3><p>{step.text}</p></article>; })}</div></Reveal></div></section>
    <section className="service-detail-cta container"><div><span className="eyebrow">READY WHEN YOU ARE</span><h2>Let's talk about<br />{service.title.toLowerCase()}.</h2><p>Tell us what you are trying to achieve. We can help you work out a sensible next step.</p></div><Button asChild size="lg"><Link to="/contact">Message our team <MessageCircle /></Link></Button></section>
    <div className="container service-detail-back"><Link to="/services"><ArrowLeft size={16} />Back to all services</Link></div>
  </main>;
}
