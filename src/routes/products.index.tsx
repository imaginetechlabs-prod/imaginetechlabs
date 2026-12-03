import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/company';
import { ProductCards } from '@/components/product-cards';
import { PageIntro, ContactBand, Reveal } from '@/components/site-shell';
export const Route = createFileRoute('/products/')({ head: () => pageHead('Our live products', 'Explore our business management and inventory system, and ForeignMartHub, our online shop platform with flexible business plans.'), component: Products });
function Products() { return <><PageIntro className="page-intro-brand" visual="products" eyebrow="BUILT BY IMAGINE. READY FOR YOU." title="Real products. Real possibilities." description="Practical software for the everyday. Meet the two platforms we're building to help businesses work smarter and reach further." /><section className="section container"><Reveal><ProductCards /></Reveal></section><ContactBand /></>; }
