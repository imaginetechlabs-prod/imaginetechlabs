import { describe, expect, it } from 'vitest';
import { company, martPlans } from './company';
describe('Supplied company offers', () => {
  it('starts business websites at ¥8,000', () => { expect(company.websiteStartingPrice).toBe(8000); });
  it('keeps Basic at ¥0/month with 2.5% successful-order commission', () => { expect(martPlans.find(plan => plan.name === 'Basic')).toMatchObject({ price: 0, commission: 2.5, freeFirstYear: false }); });
  it('keeps Growth at ¥5,000/month with 1.5% commission and the first year free', () => { expect(martPlans.find(plan => plan.name === 'Growth')).toMatchObject({ price: 5000, commission: 1.5, freeFirstYear: true }); });
  it('keeps Business Pro at ¥10,000/month with 1% commission and the first year free', () => { expect(martPlans.find(plan => plan.name === 'Business Pro')).toMatchObject({ price: 10000, commission: 1, freeFirstYear: true }); });
  it('limits the Business Pro offer to three shops', () => { expect(martPlans.find(plan => plan.name === 'Business Pro')?.shops).toBe(3); });
});