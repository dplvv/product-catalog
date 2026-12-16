import { useEffect, useState } from 'react'
import type { Product } from './types'
import type { ProductsResponse, RequestStatus } from './types'
import CatalogPage from './pages/CatalogPage'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<RequestStatus>('loading')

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

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <CatalogPage products={products} status={status} />
    </main>
  )
}
