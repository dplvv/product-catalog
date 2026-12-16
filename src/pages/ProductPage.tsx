import { Link, useParams } from 'react-router-dom'
import type { FavoritesProps, Product, RequestStatus } from '../types'
import RequestState from '../components/RequestState'
import Icon from '../ui/Icon'
import CategoryLabel from '../ui/CategoryLabel'

interface ProductPageProps extends FavoritesProps {
  products: Product[]
  status: RequestStatus
}

export default function ProductPage({ products, status, favoriteIds, onToggleFavorite }: ProductPageProps) {
  const { id } = useParams()
  if (status !== 'ready') return <RequestState status={status} />

  const product = products.find((item) => String(item.id) === id)
  const isFavorite = product !== undefined && favoriteIds.includes(product.id)

  return (
    <div className="mx-auto max-w-3xl">
      <Link to="/" className="mb-6 inline-flex items-center gap-2 font-medium text-accent hover:underline">
        <Icon name="right" className="size-5 rotate-180" />
        В каталог
      </Link>
      {product ? (
        <article className="rounded-2xl border border-line bg-white p-6 shadow-xs sm:p-10">
          <CategoryLabel category={product.category} />
          <h1 className="mt-5 text-3xl leading-tight font-bold tracking-tight wrap-anywhere sm:text-[40px]">
            {product.title}
          </h1>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-7">
            <div>
              <p className="text-sm text-muted">Цена</p>
              <p className="text-3xl font-bold tracking-tight">{product.price}</p>
            </div>
            <button
              type="button"
              aria-pressed={isFavorite}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-semibold text-white transition-colors hover:bg-indigo-800 aria-pressed:bg-rose-50 aria-pressed:text-rose-700 aria-pressed:hover:bg-rose-100"
              onClick={() => onToggleFavorite(product.id)}
            >
              <Icon name="heart" className={isFavorite ? 'size-5 fill-current' : 'size-5'} />
              {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
            </button>
          </div>
        </article>
      ) : (
        <h1 className="rounded-2xl border border-line bg-white px-6 py-20 text-center text-2xl font-bold">
          Товар не найден
        </h1>
      )}
    </div>
  )
}
