import { useQuery } from '@tanstack/react-query'
import { getProductsByShop } from '@/services/productService'

/**
 * Fetches products for a specific shop.
 * @param {string|undefined} shopId - UUID of the shop
 * @returns {{ products: Array, isLoading: boolean, error: Error|null }}
 */
export function useProducts(shopId) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['products', 'byShop', shopId],
    queryFn: () => getProductsByShop(shopId),
    enabled: !!shopId,
    staleTime: 1000 * 60 * 5,
  })

  return {
    products: data ?? [],
    isLoading,
    error,
  }
}
