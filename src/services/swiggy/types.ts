export interface CommerceAddress {
  readonly id: string;
  readonly label: string;
  readonly summary: string;
  readonly serviceable: boolean;
}

export interface CartMutationItem {
  readonly spinId: string;
  readonly quantity: number;
}

export interface CartLine {
  readonly spinId: string;
  readonly productName: string;
  readonly variantLabel: string;
  readonly quantity: number;
  readonly unitPricePaise: number;
  readonly lineTotalPaise: number;
}

export interface CartSnapshot {
  readonly cartId: string;
  readonly lines: readonly CartLine[];
  readonly itemTotalPaise: number;
  readonly deliveryFeePaise: number;
  readonly grandTotalPaise: number;
  readonly updatedAtEpochMs: number;
}

export type CommerceProviderErrorCode =
  | 'provider_unavailable'
  | 'address_not_serviceable'
  | 'product_not_found'
  | 'invalid_cart_item';

export class CommerceProviderError extends Error {
  constructor(
    readonly code: CommerceProviderErrorCode,
    message: string,
  ) {
    super(message);
    this.name = 'CommerceProviderError';
  }
}
