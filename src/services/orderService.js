import { supabase } from './supabaseClient'

/**
 * Creates an order with order items in a transaction-style flow.
 * @param {{ userId: string, fullName: string, email: string, address: string, city: string, pincode: string, total: number }} orderData
 * @param {Array<{ product: Object, quantity: number }>} cartItems
 * @returns {Promise<Object>} Created order record
 */
export async function createOrder(orderData, cartItems) {
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      user_id: orderData.userId,
      full_name: orderData.fullName,
      email: orderData.email,
      address: orderData.address,
      city: orderData.city,
      pincode: orderData.pincode,
      total: orderData.total,
    })
    .select('id, total, status, created_at')
    .single()

  if (orderError) {
    console.error('[createOrder]', orderError.message)
    throw new Error(orderError.message)
  }

  const orderItems = cartItems.map((item) => ({
    order_id: order.id,
    product_id: item.product.id,
    product_name: item.product.name,
    quantity: item.quantity,
    price_at_purchase: item.product.price,
  }))

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems)

  if (itemsError) {
    console.error('[createOrder items]', itemsError.message)
    await supabase.from('orders').delete().eq('id', order.id)
    throw new Error(itemsError.message)
  }

  return order
}

/**
 * Fetches all orders for a specific user.
 * @param {string} userId
 * @returns {Promise<Array>}
 */
export async function getOrdersByUser(userId) {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      id, total, status, created_at,
      order_items ( product_name, quantity, price_at_purchase )
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[getOrdersByUser]', error.message)
    throw new Error(error.message)
  }

  return data
}

/**
 * Fetches a single order by ID with its items.
 * @param {string} orderId
 * @returns {Promise<Object>}
 */
export async function getOrderById(orderId) {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      id, full_name, email, address, city, pincode, total, status, created_at,
      order_items ( product_name, quantity, price_at_purchase )
    `)
    .eq('id', orderId)
    .single()

  if (error) {
    console.error('[getOrderById]', error.message)
    throw new Error(error.message)
  }

  return data
}

/**
 * Fetches all orders for admin view.
 * @returns {Promise<Array>}
 */
export async function getAllOrders() {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      id, total, status, created_at, full_name, email,
      order_items ( product_name, quantity, price_at_purchase )
    `)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[getAllOrders]', error.message)
    throw new Error(error.message)
  }

  return data
}
