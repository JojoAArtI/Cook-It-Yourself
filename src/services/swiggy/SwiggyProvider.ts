import type { ProductCandidate } from '@/domain/cart/types';
import type { CartMutationItem, CartSnapshot, CommerceAddress } from '@/services/swiggy/types';

export interface SwiggyProvider {
  readonly mode: 'mock' | 'live';
  getAddresses(): Promise<readonly CommerceAddress[]>;
  searchProducts(input: {
    readonly addressId: string;
    readonly query: string;
    readonly offset?: number;
  }): Promise<readonly ProductCandidate[]>;
  getCart(): Promise<CartSnapshot>;
  replaceCart(input: {
    readonly selectedAddressId: string;
    readonly items: readonly CartMutationItem[];
  }): Promise<void>;
  clearCart(): Promise<void>;
}
