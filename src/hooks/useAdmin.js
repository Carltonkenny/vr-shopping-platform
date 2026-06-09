import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getAllShops, createShop, updateShop } from '@/services/shopService'
import { getAllProducts, createProduct, updateProduct, deleteProduct } from '@/services/productService'
import { getAllOrders } from '@/services/orderService'

export function useAdmin() {
  const queryClient = useQueryClient()

  const shopsQuery = useQuery({
    queryKey: ['shops', 'admin', 'all'],
    queryFn: () => getAllShops(),
  })

  const productsQuery = useQuery({
    queryKey: ['products', 'admin', 'all'],
    queryFn: () => getAllProducts(),
  })

  const ordersQuery = useQuery({
    queryKey: ['orders', 'admin', 'all'],
    queryFn: () => getAllOrders(),
  })

  const createShopMutation = useMutation({
    mutationFn: (shopData) => createShop(shopData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shops', 'admin', 'all'] })
      queryClient.invalidateQueries({ queryKey: ['shops', 'all'] })
    },
    onError: (error) => {
      console.error('[useCreateShop]', error.message)
    },
  })

  const updateShopMutation = useMutation({
    mutationFn: ({ shopId, updates }) => updateShop(shopId, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shops', 'admin', 'all'] })
      queryClient.invalidateQueries({ queryKey: ['shops', 'all'] })
    },
    onError: (error) => {
      console.error('[useUpdateShop]', error.message)
    },
  })

  const createProductMutation = useMutation({
    mutationFn: (productData) => createProduct(productData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products', 'admin', 'all'] })
      queryClient.invalidateQueries({ queryKey: ['products', 'byShop'] })
    },
    onError: (error) => {
      console.error('[useCreateProduct]', error.message)
    },
  })

  const updateProductMutation = useMutation({
    mutationFn: ({ productId, updates }) => updateProduct(productId, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products', 'admin', 'all'] })
      queryClient.invalidateQueries({ queryKey: ['products', 'byShop'] })
    },
    onError: (error) => {
      console.error('[useUpdateProduct]', error.message)
    },
  })

  const deleteProductMutation = useMutation({
    mutationFn: (productId) => deleteProduct(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products', 'admin', 'all'] })
      queryClient.invalidateQueries({ queryKey: ['products', 'byShop'] })
    },
    onError: (error) => {
      console.error('[useDeleteProduct]', error.message)
    },
  })

  return {
    shops: shopsQuery.data ?? [],
    products: productsQuery.data ?? [],
    orders: ordersQuery.data ?? [],
    isLoading: shopsQuery.isLoading || productsQuery.isLoading || ordersQuery.isLoading,
    error: shopsQuery.error || productsQuery.error || ordersQuery.error,
    createShop: createShopMutation.mutate,
    updateShop: updateShopMutation.mutate,
    createProduct: createProductMutation.mutate,
    updateProduct: updateProductMutation.mutate,
    deleteProduct: deleteProductMutation.mutate,
    isCreatingShop: createShopMutation.isPending,
    isUpdatingShop: updateShopMutation.isPending,
    isCreatingProduct: createProductMutation.isPending,
    isUpdatingProduct: updateProductMutation.isPending,
    isDeletingProduct: deleteProductMutation.isPending,
  }
}
