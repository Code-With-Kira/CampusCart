import type { CartLine, CartSnapshot } from '~/types/commerce'

export function calculateCartSnapshot(
  items: CartLine[],
  shippingFee = 0
): CartSnapshot {
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )

  return {
    items,
    subtotal,
    shipping_fee: shippingFee,
    total_amount: subtotal + shippingFee
  }
}
