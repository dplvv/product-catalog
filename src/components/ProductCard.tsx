import CategoryLabel from '../ui/CategoryLabel'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col items-start rounded-2xl border border-line bg-white p-5 shadow-[0_2px_4px_rgba(27,30,55,0.025)]">
      <CategoryLabel category={product.category} />
      <h2 className="mt-4 mb-7 text-lg leading-snug font-semibold tracking-tight wrap-anywhere">
        {product.title}
      </h2>
      <p className="mt-auto text-2xl font-bold tracking-tight tabular-nums">
        <span className="sr-only">Цена </span>{product.price}
      </p>
    </article>
  )
}
