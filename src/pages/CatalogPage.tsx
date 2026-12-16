import { useSearchParams } from 'react-router-dom'
import type { FavoritesProps, Product, RequestStatus } from '../types'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import Icon from '../ui/Icon'

interface CatalogPageProps extends FavoritesProps {
  products: Product[]
  status: RequestStatus
}

export default function CatalogPage({ products, status, ...favorites }: CatalogPageProps) {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const category = params.get('category') ?? ''
  const sort = params.get('sort') ?? ''

  function changeFilter(name: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(name, value)
    else next.delete(name)
    setParams(next)
  }

  const categories = [...new Set(products.map((product) => product.category))]
  const search = query.toLowerCase()
  const results = products.filter((product) =>
    (!category || category === product.category) && product.title.toLowerCase().includes(search),
  )

  if (sort === 'asc') results.sort((a, b) => a.price - b.price)
  if (sort === 'desc') results.sort((a, b) => b.price - a.price)
  if (sort === 'title') results.sort((a, b) => a.title.localeCompare(b.title))

  return (
    <>
      <div className="mb-5 flex flex-col gap-5 sm:mb-7 lg:flex-row lg:items-start lg:justify-between">
        <h1 className="flex items-center gap-3 text-[30px] leading-tight font-bold tracking-[-0.045em] sm:text-[40px]">
          Каталог товаров
          {status === 'ready' && (
            <span className="rounded-full bg-accent-soft px-3 py-1 text-base font-semibold tracking-normal text-accent" aria-live="polite">
              {results.length}
            </span>
          )}
        </h1>
        <SearchForm key={query} query={query} onSearch={(text) => changeFilter('q', text)} />
      </div>

      {status !== 'ready' ? (
        <RequestState status={status} />
      ) : (
        <>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 sm:mb-6">
            <label className="relative flex items-center text-sm font-medium lg:hidden">
              <select
                aria-label="Категория"
                value={category}
                onChange={(event) => changeFilter('category', event.target.value)}
                className="appearance-none rounded-full border border-line bg-white py-2.5 pr-8 pl-4"
              >
                <option value="">Все товары</option>
                {categories.map((item) => (
                  <option key={item} value={item}>{item.charAt(0).toUpperCase() + item.slice(1)}</option>
                ))}
              </select>
              <Icon name="down" className="pointer-events-none absolute right-3 size-4" />
            </label>
            <div className="hidden flex-wrap gap-2 lg:flex" role="group" aria-label="Категории товаров">
              {['', ...categories].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => changeFilter('category', item)}
                  aria-pressed={category === item}
                  className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium transition-colors first-letter:uppercase hover:border-accent aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
                >
                  {item || 'Все товары'}
                </button>
              ))}
            </div>
            <label className="relative flex items-center text-sm font-medium">
              <Icon name="sort" className="pointer-events-none absolute left-1 size-[18px] text-muted" />
              <select
                className="appearance-none rounded-lg py-2 pr-6 pl-7 hover:text-accent"
                aria-label="Сортировка"
                value={sort}
                onChange={(event) => changeFilter('sort', event.target.value)}
              >
                <option value="">По умолчанию</option>
                <option value="asc">Сначала дешевле</option>
                <option value="desc">Сначала дороже</option>
                <option value="title">По названию</option>
              </select>
              <Icon name="down" className="pointer-events-none absolute right-0 size-4" />
            </label>
          </div>
          {results.length > 0 ? (
            <ProductList products={results} {...favorites} />
          ) : (
            <div className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-2xl border border-line bg-white px-5 text-center">
              <Icon name="search" className="size-8 text-accent" />
              <p role="status" className="text-xl font-semibold">Ничего не найдено</p>
              <button type="button" className="rounded-lg font-semibold text-accent hover:underline" onClick={() => setParams({})}>
                Сбросить поиск и фильтры
              </button>
            </div>
          )}
        </>
      )}
    </>
  )
}
