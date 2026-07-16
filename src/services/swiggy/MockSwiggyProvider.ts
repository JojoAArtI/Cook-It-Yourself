import type { ProductCandidate, ProductVariant } from '@/domain/cart/types';
import { mockProducts } from '@/fixtures/mockProducts';
import type { SwiggyProvider } from '@/services/swiggy/SwiggyProvider';
import { CommerceProviderError, type CartSnapshot, type CommerceAddress } from '@/services/swiggy/types';

const DEMO_ADDRESS = {
  id: 'address_demo_home',
  label: 'Demo home',
  summary: 'Offline fixture · no real address',
  serviceable: true,
} as const satisfies CommerceAddress;

export class MockSwiggyProvider implements SwiggyProvider {
  readonly mode = 'mock' as const;
  private cart: CartSnapshot;

  constructor(
    private readonly products: readonly ProductCandidate[] = mockProducts,
    private readonly now: () => number = Date.now,
  ) {
    this.cart = this.emptyCart();
  }

  async getAddresses(): Promise<readonly CommerceAddress[]> {
    return [DEMO_ADDRESS];
  }

  async searchProducts(input: {
    readonly addressId: string;
    readonly query: string;
    readonly offset?: number;
  }): Promise<readonly ProductCandidate[]> {
    this.assertAddress(input.addressId);
    const query = input.query.trim().toLocaleLowerCase();
    if (!query) {
      return [];
    }
    return this.products.filter((product) =>
      [product.displayName, product.brand, ...product.searchTerms]
        .some((term) => term.toLocaleLowerCase().includes(query) || query.includes(term.toLocaleLowerCase())),
    );
  }

  async getCart(): Promise<CartSnapshot> {
    return this.cart;
  }

  async replaceCart(input: {
    readonly selectedAddressId: string;
    readonly items: readonly { readonly spinId: string; readonly quantity: number }[];
  }): Promise<void> {
    this.assertAddress(input.selectedAddressId);
    const variants = new Map<string, { product: ProductCandidate; variant: ProductVariant }>();
    for (const product of this.products) {
      for (const variant of product.variants) {
        variants.set(variant.spinId, { product, variant });
      }
    }

    const lines = input.items.map((item) => {
      const match = variants.get(item.spinId);
      if (!match || !Number.isInteger(item.quantity) || item.quantity < 1) {
        throw new CommerceProviderError('invalid_cart_item', `Invalid mock cart line: ${item.spinId}`);
      }
      return {
        spinId: item.spinId,
        productName: match.product.displayName,
        variantLabel: match.variant.label,
        quantity: item.quantity,
        unitPricePaise: match.variant.pricePaise,
        lineTotalPaise: match.variant.pricePaise * item.quantity,
      };
    });
    const itemTotalPaise = lines.reduce((total, line) => total + line.lineTotalPaise, 0);
    this.cart = {
      cartId: 'mock_cart_ciy',
      lines,
      itemTotalPaise,
      deliveryFeePaise: 0,
      grandTotalPaise: itemTotalPaise,
      updatedAtEpochMs: this.now(),
    };
  }

  async clearCart(): Promise<void> {
    this.cart = this.emptyCart();
  }

  private assertAddress(addressId: string): void {
    if (addressId !== DEMO_ADDRESS.id) {
      throw new CommerceProviderError('address_not_serviceable', 'The selected demo address is unavailable.');
    }
  }

  private emptyCart(): CartSnapshot {
    return {
      cartId: 'mock_cart_ciy', lines: [], itemTotalPaise: 0, deliveryFeePaise: 0,
      grandTotalPaise: 0, updatedAtEpochMs: this.now(),
    };
  }
}
