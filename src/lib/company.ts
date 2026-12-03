export const company = {
  name: 'Imagine Tech Labs',
  email: 'imaginetechlabs@gmail.com',
  phone: '+94 76 457 8547',
  phoneHref: 'tel:+94764578547',
  websiteStartingPrice: 8000,
};

export const services = [
  { name: 'Business websites', description: 'A professional online presence that puts your business in the spotlight.', icon: 'code', number: '01' },
  { name: 'E-commerce websites', description: 'From your first product to a thriving online store. Make every sale count.', icon: 'cart', number: '02' },
  { name: 'Custom web applications', description: 'Purpose-built software shaped around the way your business works.', icon: 'layers', number: '03' },
  { name: 'Cloud integration', description: 'Connect your tools, keep your data in sync, and work from anywhere.', icon: 'cloud', number: '04' },
  { name: 'Ongoing support', description: 'A technology partner you can turn to, long after launch day.', icon: 'support', number: '05' },
] as const;

export const inventoryFeatures = [
  { title: 'Sales & POS', items: ['Fast billing', 'Sales reports', 'Discounts & coupons', 'Receipt printing'] },
  { title: 'Inventory & stock', items: ['Stock control', 'Raw materials', 'Stock movement', 'Suppliers'] },
  { title: 'Business insights', items: ['Real-time dashboard', 'Branch reports', 'Export reports', 'Analytics'] },
  { title: 'QR ordering', items: ['Table QR menu', 'Kitchen queue', 'Contactless ordering'] },
  { title: 'User management', items: ['Roles & permissions', 'Multi-branch support', 'Secure access'] },
  { title: 'More possibilities', items: ['Production orders', 'Wastage management', 'Multi-branch operations', 'Cloud sync'] },
];
export const inventoryLanguages = ['Japanese', 'English', 'Nepali', 'Hindi', 'Sinhala', 'Chinese'];
export const martFeatures = ['Orders, revenue & analytics dashboard', 'Select, propose & sync store products', 'Manage stock & prices', 'Inventory history', 'Order management & history', 'Deals & promotions', 'Store profile', 'Delivery settings', 'Customer support chat', 'Instant notifications', 'Category management', 'Role-based access'];
export const martPlans = [
  { name: 'Basic', price: 0, commission: 2.5, freeFirstYear: false, shops: 1 },
  { name: 'Growth', price: 5000, commission: 1.5, freeFirstYear: true, shops: 1 },
  { name: 'Business Pro', price: 10000, commission: 1, freeFirstYear: true, shops: 3 },
];
export const martCommonFeatures = ['Online storefront', 'Product & inventory management', 'Order management', 'Sales reports', 'CSV import / export', 'Deals & coupons', 'Stripe Connect payout setup', 'Free shop setup', 'Free customer support'];
export const martProFeatures = ['Multiple shops (up to 3)', 'Homepage banners & promotions', 'Featured shop promotion', 'Marketing campaign management', 'Priority support'];
export function pageHead(title: string, description: string) {
  return { meta: [{ title: `${title} | Imagine Tech Labs` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | Imagine Tech Labs` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}