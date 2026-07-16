import { getMissingIngredients, scaleRecipeIngredients } from '@/domain/recipes/recipeMath';
import { defaultRecipeCustomization, paneerButterMasalaRecipe } from '@/fixtures/paneerButterMasala';
import { buildCartRecommendations, prepareDemoCart } from '@/services/recommendationService';
import { MockSwiggyProvider } from '@/services/swiggy/MockSwiggyProvider';

describe('MockSwiggyProvider', () => {
  it('searches by verified address and replaces the complete cart', async () => {
    const provider = new MockSwiggyProvider(undefined, () => 42);
    const [address] = await provider.getAddresses();
    expect(address).toBeDefined();
    const paneer = await provider.searchProducts({ addressId: address!.id, query: 'fresh paneer' });
    expect(paneer[0]?.ingredientId).toBe('paneer');

    await provider.replaceCart({ selectedAddressId: address!.id, items: [{ spinId: 'spin_paneer_200', quantity: 2 }] });
    expect((await provider.getCart()).lines).toHaveLength(1);
    await provider.replaceCart({ selectedAddressId: address!.id, items: [{ spinId: 'spin_cream_200', quantity: 1 }] });
    const cart = await provider.getCart();
    expect(cart.lines).toHaveLength(1);
    expect(cart.lines[0]?.spinId).toBe('spin_cream_200');
    expect(cart.updatedAtEpochMs).toBe(42);
  });

  it('builds all recommendations then re-fetches the prepared cart', async () => {
    const provider = new MockSwiggyProvider();
    const [address] = await provider.getAddresses();
    const needs = getMissingIngredients(
      scaleRecipeIngredients(paneerButterMasalaRecipe, defaultRecipeCustomization),
      defaultRecipeCustomization,
    );
    const recommendations = await buildCartRecommendations({ provider, addressId: address!.id, needs, budgetMode: 'balanced' });
    const cart = await prepareDemoCart({ provider, addressId: address!.id, recommendations });
    expect(recommendations.length).toBe(needs.length);
    expect(cart.lines).toHaveLength(needs.length);
    expect(cart.grandTotalPaise).toBeGreaterThan(0);
  });
});
