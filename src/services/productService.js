import { supabase } from './supabaseClient'

/**
 * Fetches all active products for a given shop.
 * @param {string} shopId - UUID of the shop
 * @returns {Promise<Array>} Products ordered by shelf position
 */
export async function getProductsByShop(shopId) {
  const { data, error } = await supabase
    .from('products')
    .select('id, name, description, price, image_url, shelf_position')
    .eq('shop_id', shopId)
    .eq('is_active', true)
    .order('shelf_position', { ascending: true })

  if (error) {
    console.error('[getProductsByShop]', error.message)
    throw new Error(error.message)
  }

  return data
}

/**
 * Fetches all products for admin view including shop name.
 * @returns {Promise<Array>} All products with joined shop name
 */
export async function getAllProducts() {
  const { data, error } = await supabase
    .from('products')
    .select(`
      id, name, description, price, image_url,
      stock, is_active, shelf_position, created_at,
      shops ( id, name )
    `)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[getAllProducts]', error.message)
    throw new Error(error.message)
  }

  return data
}

/**
 * Creates a new product in a specified shop.
 * @param {{ shopId: string, name: string, description: string, price: number, imageUrl?: string, stock?: number, shelfPosition?: number }} productData
 * @returns {Promise<Object>} Created product record
 */
export async function createProduct(productData) {
  const { data, error } = await supabase
    .from('products')
    .insert({
      shop_id: productData.shopId,
      name: productData.name,
      description: productData.description,
      price: productData.price,
      image_url: productData.imageUrl,
      stock: productData.stock,
      shelf_position: productData.shelfPosition,
    })
    .select('id, name, price, stock, is_active')
    .single()

  if (error) {
    console.error('[createProduct]', error.message)
    throw new Error(error.message)
  }

  return data
}

/**
 * Updates an existing product.
 * @param {string} productId
 * @param {{ name?: string, description?: string, price?: number, imageUrl?: string, stock?: number, shelfPosition?: number, isActive?: boolean }} updates
 * @returns {Promise<Object>} Updated product record
 */
export async function updateProduct(productId, updates) {
  const { data, error } = await supabase
    .from('products')
    .update({
      name: updates.name,
      description: updates.description,
      price: updates.price,
      image_url: updates.imageUrl,
      stock: updates.stock,
      shelf_position: updates.shelfPosition,
      is_active: updates.isActive,
    })
    .eq('id', productId)
    .select('id, name, price, stock, is_active')
    .single()

  if (error) {
    console.error('[updateProduct]', error.message)
    throw new Error(error.message)
  }

  return data
}

/**
 * Deletes a product permanently.
 * @param {string} productId
 * @returns {Promise<void>}
 */
export async function deleteProduct(productId) {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', productId)

  if (error) {
    console.error('[deleteProduct]', error.message)
    throw new Error(error.message)
  }
}
