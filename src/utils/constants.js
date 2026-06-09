export const MAX_CART_ITEMS = 20

export const SHELF_POSITIONS = {
  1: [-6, 2.3, -8],
  2: [0, 2.3, -8],
  3: [6, 2.3, -8],
  4: [-6, 2.3, 0],
  5: [-6, 1.3, -8],
  6: [0, 1.3, -8],
  7: [6, 1.3, -8],
  8: [-6, 1.3, 0],
}

export const BOTTOM_SHELF_POSITIONS = {
  9:  [-6, 0.45, -8],
  10: [0, 0.45, -8],
  11: [6, 0.45, -8],
  12: [-6, 0.45, 0],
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
