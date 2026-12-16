import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import type { Product } from './types'
import type { ProductsResponse, RequestStatus } from './types'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'
import Navigation from './components/Navigation'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<RequestStatus>('loading')
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

  function toggleFavorite(id: number) {
    setFavoriteIds((ids) =>
      ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id],
    )
  }

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=30', {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)

        const data: ProductsResponse = await response.json()
        if (!Array.isArray(data.products)) throw new Error('Нет списка товаров')

        setProducts(data.products)
        setStatus('ready')
      } catch {
        if (!controller.signal.aborted) setStatus('error')
      }
    }

    loadProducts()
    return () => controller.abort()
  }, [])

  const favorites = { favoriteIds, onToggleFavorite: toggleFavorite }

  return (
    <>
      <Navigation count={favoriteIds.length} />
      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-8 sm:py-10">
        <Routes>
          <Route path="/" element={<CatalogPage products={products} status={status} {...favorites} />} />
          <Route path="/favorites" element={<FavoritesPage products={products} {...favorites} />} />
          <Route path="/products/:id" element={<ProductPage products={products} status={status} {...favorites} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  )
}
