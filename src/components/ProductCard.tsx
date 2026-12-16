import { Link } from 'react-router-dom'
import type { Product } from '../types'
import CategoryLabel from '../ui/CategoryLabel'
import Icon from '../ui/Icon'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  const action = isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'

  return (
    <article className="group relative flex h-full min-h-48 flex-col rounded-2xl border border-line bg-white p-5 shadow-[0_2px_4px_rgba(27,30,55,0.025)] transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between">
        <CategoryLabel category={product.category} />
        <button
          type="button"
          className="relative z-10 -my-2 -mr-2 grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-rose-50 hover:text-rose-600 aria-pressed:text-rose-600"
          aria-pressed={isFavorite}
          aria-label={`${action}: ${product.title}`}
          title={action}
          onClick={() => onToggleFavorite(product.id)}
        >
          <Icon name="heart" className={isFavorite ? 'size-[22px] fill-current' : 'size-[22px]'} />
        </button>
      </div>
      <h2 className="mt-4 mb-7 text-lg leading-snug font-semibold tracking-tight wrap-anywhere">
        <Link to={`/products/${product.id}`} className="after:absolute after:inset-0 after:rounded-2xl">
          {product.title}
        </Link>
      </h2>
      <div className="mt-auto flex items-center justify-between gap-2">
        <p className="text-2xl font-bold tracking-tight tabular-nums">
          <span className="sr-only">Цена </span>{product.price}
        </p>
        <span aria-hidden="true" className="pointer-events-none flex items-center gap-1.5 text-sm font-medium text-accent">
          Подробнее
          <Icon name="right" className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  )
}
