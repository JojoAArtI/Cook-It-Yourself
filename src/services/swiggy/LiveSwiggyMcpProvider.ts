import type { SwiggyProvider } from '@/services/swiggy/SwiggyProvider';
import { CommerceProviderError } from '@/services/swiggy/types';

export class LiveSwiggyMcpProvider implements SwiggyProvider {
  readonly mode = 'live' as const;

  private unavailable(): never {
    throw new CommerceProviderError(
      'provider_unavailable',
      'Live Swiggy MCP access is not configured. CIY is running in Demo Mode.',
    );
  }

  async getAddresses(): Promise<never> { return this.unavailable(); }
  async searchProducts(): Promise<never> { return this.unavailable(); }
  async getCart(): Promise<never> { return this.unavailable(); }
  async replaceCart(): Promise<never> { return this.unavailable(); }
  async clearCart(): Promise<never> { return this.unavailable(); }
}
