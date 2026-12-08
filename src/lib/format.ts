export function formatPrice(amount: number): string {
  return `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function createCartItemKey(productId: string, sizeLabel: string): string {
  return `${productId}::${sizeLabel}`;
}
