export interface Product {
  id: number
  title: string
  category: string
  price: number
}

export interface ProductsResponse {
  products: Product[]
  total: number
  skip: number
  limit: number
}

export type RequestStatus = 'loading' | 'error' | 'ready'

export interface FavoritesProps {
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}
