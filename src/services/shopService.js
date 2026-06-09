import { supabase } from './supabaseClient'

/**
 * Fetches all active shops for the user-facing lobby.
 * @returns {Promise<Array>} Active shops ordered by creation date
 */
export async function getActiveShops() {
  const { data, error } = await supabase
    .from('shops')
    .select('id, name, theme, description, color')
    .eq('is_active', true)
    .order('created_at', { ascending: true })

  if (error) {
    console.error('[getActiveShops]', error.message)
    throw new Error(error.message)
  }

  return data
}

/**
 * Fetches all shops including inactive for admin view.
 * @returns {Promise<Array>} All shops ordered by creation date
 */
export async function getAllShops() {
  const { data, error } = await supabase
    .from('shops')
    .select('id, name, theme, description, color, is_active, created_at')
    .order('created_at', { ascending: true })

  if (error) {
    console.error('[getAllShops]', error.message)
    throw new Error(error.message)
  }

  return data
}

/**
 * Creates a new shop.
 * @param {{ name: string, theme: string, description: string, color: string }} shopData
 * @returns {Promise<Object>} Created shop record
 */
export async function createShop(shopData) {
  const { data, error } = await supabase
    .from('shops')
    .insert({
      name: shopData.name,
      theme: shopData.theme,
      description: shopData.description,
      color: shopData.color,
    })
    .select('id, name, theme, description, color, is_active')
    .single()

  if (error) {
    console.error('[createShop]', error.message)
    throw new Error(error.message)
  }

  return data
}

/**
 * Updates an existing shop.
 * @param {string} shopId
 * @param {{ name?: string, theme?: string, description?: string, color?: string, is_active?: boolean }} updates
 * @returns {Promise<Object>} Updated shop record
 */
export async function updateShop(shopId, updates) {
  const payload = {}
  if (updates.name !== undefined) payload.name = updates.name
  if (updates.theme !== undefined) payload.theme = updates.theme
  if (updates.description !== undefined) payload.description = updates.description
  if (updates.color !== undefined) payload.color = updates.color
  if (updates.is_active !== undefined) payload.is_active = updates.is_active

  const { data, error } = await supabase
    .from('shops')
    .update(payload)
    .eq('id', shopId)
    .select('id, name, theme, description, color, is_active')
    .single()

  if (error) {
    console.error('[updateShop]', error.message)
    throw new Error(error.message)
  }

  return data
}
