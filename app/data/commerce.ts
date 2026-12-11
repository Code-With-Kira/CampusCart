import type {
  Cart,
  CartItem,
  InventoryMovement,
  Order,
  OrderAddress,
  OrderItem,
  OrderStatusHistory,
  Payment
} from '~/types/entities'

export const mockCarts: Cart[] = [
  { cart_id: 1, user_id: 1, created_at: '2026-02-20T08:00:00.000Z', updated_at: '2026-02-20T10:30:00.000Z' },
  { cart_id: 2, user_id: 2, created_at: '2026-02-20T08:00:00.000Z', updated_at: '2026-02-20T09:15:00.000Z' }
]

export const mockCartItems: CartItem[] = [
  { cart_item_id: 1, cart_id: 1, product_id: 1, quantity: 2, created_at: '2026-02-20T09:00:00.000Z', updated_at: '2026-02-20T10:30:00.000Z' },
  { cart_item_id: 2, cart_id: 1, product_id: 5, quantity: 1, created_at: '2026-02-20T09:10:00.000Z', updated_at: '2026-02-20T09:10:00.000Z' },
  { cart_item_id: 3, cart_id: 1, product_id: 9, quantity: 1, created_at: '2026-02-20T09:30:00.000Z', updated_at: '2026-02-20T09:30:00.000Z' },
  { cart_item_id: 4, cart_id: 2, product_id: 6, quantity: 1, created_at: '2026-02-20T09:15:00.000Z', updated_at: '2026-02-20T09:15:00.000Z' }
]

export const mockOrders: Order[] = [
  { order_id: 1, user_id: 1, order_number: 'CC-20260218-0001', subtotal: 2525, shipping_fee: 0, total_amount: 2525, order_status: 'completed', placed_at: '2026-02-18T10:15:00.000Z', created_at: '2026-02-18T10:15:00.000Z', updated_at: '2026-02-20T14:00:00.000Z' },
  { order_id: 2, user_id: 1, order_number: 'CC-20260219-0002', subtotal: 768, shipping_fee: 0, total_amount: 768, order_status: 'processing', placed_at: '2026-02-19T13:30:00.000Z', created_at: '2026-02-19T13:30:00.000Z', updated_at: '2026-02-19T16:00:00.000Z' },
  { order_id: 3, user_id: 2, order_number: 'CC-20260220-0003', subtotal: 649, shipping_fee: 0, total_amount: 649, order_status: 'shipped', placed_at: '2026-02-20T09:45:00.000Z', created_at: '2026-02-20T09:45:00.000Z', updated_at: '2026-02-20T11:20:00.000Z' },
  { order_id: 4, user_id: 1, order_number: 'CC-20260221-0004', subtotal: 1369, shipping_fee: 0, total_amount: 1369, order_status: 'placed', placed_at: '2026-02-21T08:20:00.000Z', created_at: '2026-02-21T08:20:00.000Z', updated_at: '2026-02-21T08:20:00.000Z' }
]

export const mockOrderItems: OrderItem[] = [
  { order_item_id: 1, order_id: 1, product_id: 1, product_name: 'Campus A5 Spiral Notebook', quantity: 2, unit_price: 89, subtotal: 178 },
  { order_item_id: 2, order_id: 1, product_id: 5, product_name: 'Braided USB-C Charging Cable', quantity: 1, unit_price: 299, subtotal: 299 },
  { order_item_id: 3, order_id: 1, product_id: 9, product_name: 'Campus Daypack 18L', quantity: 1, unit_price: 1899, subtotal: 1899 },
  { order_item_id: 4, order_id: 1, product_id: 3, product_name: 'Pastel Highlighter Set', quantity: 1, unit_price: 149, subtotal: 149 },
  { order_item_id: 5, order_id: 2, product_id: 2, product_name: 'Black Gel Pen 0.5mm', quantity: 2, unit_price: 35, subtotal: 70 },
  { order_item_id: 6, order_id: 2, product_id: 3, product_name: 'Pastel Highlighter Set', quantity: 1, unit_price: 149, subtotal: 149 },
  { order_item_id: 7, order_id: 2, product_id: 10, product_name: 'Insulated Water Bottle', quantity: 1, unit_price: 549, subtotal: 549 },
  { order_item_id: 8, order_id: 3, product_id: 6, product_name: 'Compact Wireless Mouse', quantity: 1, unit_price: 649, subtotal: 649 },
  { order_item_id: 9, order_id: 4, product_id: 8, product_name: 'LED Desk Study Lamp', quantity: 1, unit_price: 1299, subtotal: 1299 },
  { order_item_id: 10, order_id: 4, product_id: 2, product_name: 'Black Gel Pen 0.5mm', quantity: 2, unit_price: 35, subtotal: 70 }
]

export const mockPayments: Payment[] = [
  { payment_id: 1, order_id: 1, payment_method: 'cash_on_delivery', payment_status: 'paid', amount: 2525, payment_reference: 'SIM-COD-CC1001', paid_at: '2026-02-20T14:00:00.000Z', created_at: '2026-02-18T10:15:00.000Z' },
  { payment_id: 2, order_id: 2, payment_method: 'cash_on_delivery', payment_status: 'pending', amount: 768, payment_reference: 'SIM-COD-CC1002', paid_at: '', created_at: '2026-02-19T13:30:00.000Z' },
  { payment_id: 3, order_id: 3, payment_method: 'cash_on_delivery', payment_status: 'pending', amount: 649, payment_reference: 'SIM-COD-CC1003', paid_at: '', created_at: '2026-02-20T09:45:00.000Z' },
  { payment_id: 4, order_id: 4, payment_method: 'cash_on_delivery', payment_status: 'pending', amount: 1369, payment_reference: 'SIM-COD-CC1004', paid_at: '', created_at: '2026-02-21T08:20:00.000Z' }
]

export const mockOrderAddresses: OrderAddress[] = [
  { order_address_id: 1, order_id: 1, recipient_name: 'Mikaela Santos', phone_number: '09171234567', barangay: 'Lourdes', city: 'Cagayan de Oro' },
  { order_address_id: 2, order_id: 2, recipient_name: 'Mikaela Santos', phone_number: '09171234567', barangay: 'Lourdes', city: 'Cagayan de Oro' },
  { order_address_id: 3, order_id: 3, recipient_name: 'Daniel Reyes', phone_number: '09199876543', barangay: 'Nazareth', city: 'Cagayan de Oro' },
  { order_address_id: 4, order_id: 4, recipient_name: 'Mikaela Santos', phone_number: '09981234567', barangay: 'Bulua', city: 'Cagayan de Oro' }
]

export const mockInventoryMovements: InventoryMovement[] = [
  { movement_id: 1, product_id: 1, order_id: 1, created_by: 3, movement_type: 'sale', quantity_change: -2, notes: 'Quantity reserved for completed mock order CC-20260218-0001.', created_at: '2026-02-18T10:15:00.000Z' },
  { movement_id: 2, product_id: 5, order_id: 1, created_by: 3, movement_type: 'sale', quantity_change: -1, notes: 'Quantity reserved for completed mock order CC-20260218-0001.', created_at: '2026-02-18T10:15:00.000Z' },
  { movement_id: 3, product_id: 9, order_id: 1, created_by: 3, movement_type: 'sale', quantity_change: -1, notes: 'Quantity reserved for completed mock order CC-20260218-0001.', created_at: '2026-02-18T10:15:00.000Z' },
  { movement_id: 4, product_id: 3, order_id: 1, created_by: 3, movement_type: 'sale', quantity_change: -1, notes: 'Quantity reserved for completed mock order CC-20260218-0001.', created_at: '2026-02-18T10:15:00.000Z' },
  { movement_id: 5, product_id: 2, order_id: 2, created_by: 3, movement_type: 'sale', quantity_change: -2, notes: 'Quantity reserved for mock order CC-20260219-0002.', created_at: '2026-02-19T13:30:00.000Z' },
  { movement_id: 6, product_id: 3, order_id: 2, created_by: 3, movement_type: 'sale', quantity_change: -1, notes: 'Quantity reserved for mock order CC-20260219-0002.', created_at: '2026-02-19T13:30:00.000Z' },
  { movement_id: 7, product_id: 10, order_id: 2, created_by: 3, movement_type: 'sale', quantity_change: -1, notes: 'Quantity reserved for mock order CC-20260219-0002.', created_at: '2026-02-19T13:30:00.000Z' },
  { movement_id: 8, product_id: 6, order_id: 3, created_by: 3, movement_type: 'sale', quantity_change: -1, notes: 'Quantity reserved for mock order CC-20260220-0003.', created_at: '2026-02-20T09:45:00.000Z' },
  { movement_id: 9, product_id: 8, order_id: 4, created_by: 3, movement_type: 'sale', quantity_change: -1, notes: 'Quantity reserved for mock order CC-20260221-0004.', created_at: '2026-02-21T08:20:00.000Z' },
  { movement_id: 10, product_id: 2, order_id: 4, created_by: 3, movement_type: 'sale', quantity_change: -2, notes: 'Quantity reserved for mock order CC-20260221-0004.', created_at: '2026-02-21T08:20:00.000Z' }
]

export const mockOrderStatusHistory: OrderStatusHistory[] = [
  { status_history_id: 1, order_id: 1, changed_by: 3, status: 'placed', remarks: 'Mock order created.', created_at: '2026-02-18T10:15:00.000Z' },
  { status_history_id: 2, order_id: 1, changed_by: 3, status: 'processing', remarks: 'Mock order prepared.', created_at: '2026-02-19T08:30:00.000Z' },
  { status_history_id: 3, order_id: 1, changed_by: 3, status: 'completed', remarks: 'Mock order completed.', created_at: '2026-02-20T14:00:00.000Z' },
  { status_history_id: 4, order_id: 2, changed_by: 3, status: 'placed', remarks: 'Mock order created.', created_at: '2026-02-19T13:30:00.000Z' },
  { status_history_id: 5, order_id: 2, changed_by: 3, status: 'processing', remarks: 'Mock order is being prepared.', created_at: '2026-02-19T16:00:00.000Z' },
  { status_history_id: 6, order_id: 3, changed_by: 3, status: 'placed', remarks: 'Mock order created.', created_at: '2026-02-20T09:45:00.000Z' },
  { status_history_id: 7, order_id: 3, changed_by: 3, status: 'shipped', remarks: 'Mock shipment prepared.', created_at: '2026-02-20T11:20:00.000Z' },
  { status_history_id: 8, order_id: 4, changed_by: 3, status: 'placed', remarks: 'Mock order created.', created_at: '2026-02-21T08:20:00.000Z' }
]
