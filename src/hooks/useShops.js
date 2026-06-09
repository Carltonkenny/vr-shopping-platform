import { useQuery } from '@tanstack/react-query'
import { getActiveShops } from '@/services/shopService'

/**
 * Fetches all active shops for the mall lobby.
 * @returns {{ shops: Array, isLoading: boolean, error: Error|null }}
 */
export function useShops() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['shops', 'all'],
    queryFn: () => getActiveShops(),
    staleTime: 1000 * 60 * 5,
  })

  return {
    shops: data ?? [],
    isLoading,
    error,
  }
}
