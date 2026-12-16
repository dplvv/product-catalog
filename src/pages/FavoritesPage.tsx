import { Link } from 'react-router-dom'
import type { FavoritesProps, Product } from '../types'
import ProductList from '../components/ProductList'
import Icon from '../ui/Icon'

interface FavoritesPageProps extends FavoritesProps {
  products: Product[]
}

export default function FavoritesPage({ products, ...favorites }: FavoritesPageProps) {
  const saved = products.filter((product) => favorites.favoriteIds.includes(product.id))

  return (
    <>
      <h1 className="mb-7 text-[30px] leading-tight font-bold tracking-[-0.045em] sm:text-[40px]">
        Избранное
      </h1>
      {saved.length > 0 ? (
        <ProductList products={saved} {...favorites} />
      ) : (
        <div className="flex min-h-80 flex-col items-center justify-center gap-5 rounded-2xl border border-line bg-white px-5 text-center">
          <div className="grid size-14 place-items-center rounded-full bg-accent-soft text-accent">
            <Icon name="heart" className="size-7" />
          </div>
          <p role="status" className="text-xl font-semibold">В избранном пока ничего нет</p>
          <Link to="/" className="rounded-xl bg-accent px-5 py-3 font-semibold text-white hover:bg-indigo-800">
            Перейти в каталог
          </Link>
        </div>
      )}
    </>
  )
}
