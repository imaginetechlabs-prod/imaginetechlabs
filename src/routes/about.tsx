import { createFileRoute } from '@tanstack/react-router';
import { ArrowUpRight, Code2, Lightbulb, TrendingUp } from 'lucide-react';
import { pageHead } from '@/lib/company';
import { ContactBand, PageIntro, TextLink, Reveal } from '@/components/site-shell';
const logo = { url: '/images/logo.jpeg' };
export const Route = createFileRoute('/about')({ head: () => pageHead('About us', 'Imagine Tech Labs brings business websites, custom software, and practical hosted products together to help businesses innovate, build, and grow.'), component: About });
function About() {
  const values = [
    { title: 'Innovate', icon: Lightbulb, text: 'Start with a better question. Find a smarter way to move your business forward.' },
    { title: 'Build', icon: Code2, text: 'Turn ideas into useful, thoughtful technology that meets real business needs.' },
    { title: 'Grow', icon: TrendingUp, text: 'Create the foundation for your next stage, with connected tools and ongoing support.' }
  ];

  return <>
    <PageIntro className="page-intro-brand" visual="about" eyebrow="MEET IMAGINE TECH LABS" title="A little imagination. A lot of possibility." description="We're a software company focused on making technology useful for your business. We build websites, applications, and products that turn everyday challenges into new opportunities." />
    <section className="about-story container"><Reveal><div className="about-logo"><img src={logo.url} alt="Imagine Tech Labs colorful company logo" /></div></Reveal><Reveal><div><span className="eyebrow">TECHNOLOGY WITH PURPOSE</span><h2>Not just software.<br />A step forward.</h2><p>Every business has its own way of working. That's why we bring together professional website development, custom web applications, e-commerce, and cloud integration — with support that continues after launch.</p><p>Our business management platform and ForeignMartHub bring that same thinking to practical products: connected operations and a stronger online presence.</p><TextLink to="/products">Meet our products <ArrowUpRight /></TextLink></div></Reveal></section>
    <section className="section container about-values-section">
      <Reveal className="values-grid about-values-grid">
        {values.map((value, index) => <article className={`value-item about-value-card about-value-card-${index + 1}`} key={value.title}>
          <div className="about-value-top"><span className="about-value-index">0{index + 1}<i /></span><span className="about-value-icon"><value.icon size={27} strokeWidth={1.8} /></span></div>
          <h3>{value.title}<span>.</span></h3>
          <p>{value.text}</p>
          <div className="about-value-rule" aria-hidden="true"><i /></div>
        </article>)}
      </Reveal>
    </section>
    <ContactBand />
  </>;
}
