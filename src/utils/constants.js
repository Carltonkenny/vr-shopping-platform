export const MAX_CART_ITEMS = 20

export const SHELF_POSITIONS = {
  1: [-5, 2.3, -6],
  2: [0, 2.3, -6],
  3: [5, 2.3, -6],
  4: [-5, 2.3, 0],
  5: [-5, 1.3, -6],
  6: [0, 1.3, -6],
  7: [5, 1.3, -6],
  8: [-5, 1.3, 0],
}

export const ORDER_STATUS_LABELS = {
  confirmed: 'Confirmed',
  processing: 'Processing',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
}

export const ORDER_STATUS_COLORS = {
  confirmed: 'bg-blue-100 text-blue-800',
  processing: 'bg-yellow-100 text-yellow-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
}
