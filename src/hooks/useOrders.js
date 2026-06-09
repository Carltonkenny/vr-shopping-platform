import { useQuery } from '@tanstack/react-query'
import { getOrdersByUser } from '@/services/orderService'

/**
 * Fetches orders for the authenticated user.
 * @param {string|undefined} userId
 * @returns {{ orders: Array, isLoading: boolean, error: Error|null }}
 */
export function useOrders(userId) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['orders', 'byUser', userId],
    queryFn: () => getOrdersByUser(userId),
    enabled: !!userId,
    staleTime: 1000 * 60,
  })

  return {
    orders: data ?? [],
    isLoading,
    error,
  }
}
