import { useState } from 'react'
import type { FormEvent } from 'react'
import Icon from '../ui/Icon'

interface SearchFormProps {
  query: string
  onSearch: (query: string) => void
}

export default function SearchForm({ query, onSearch }: SearchFormProps) {
  const [value, setValue] = useState(query)
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = value.trim()

    if (!text) {
      setError('Введите название товара')
      return
    }
    if (text.length < 2) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    setValue(text)
    onSearch(text)
  }

  function clearSearch() {
    setValue('')
    setError('')
    onSearch('')
  }

  return (
    <form role="search" className="w-full lg:max-w-lg" onSubmit={handleSubmit}>
      <div className="flex items-center gap-2 rounded-2xl border border-line bg-white py-1.5 pr-1.5 pl-4 shadow-xs focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/15">
        <Icon name="search" className="size-5 shrink-0 text-muted" />
        <input
          type="text"
          inputMode="search"
          aria-label="Название товара"
          placeholder="Поиск по названию"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'search-error' : undefined}
          className="h-10 min-w-0 flex-1 text-base placeholder:text-muted focus-visible:outline-none"
        />
        {(value || query) && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label="Очистить поиск"
            className="grid size-8 shrink-0 place-items-center rounded-lg text-muted hover:bg-slate-100 hover:text-ink"
          >
            <Icon name="close" className="size-4" />
          </button>
        )}
        <button type="submit" className="h-10 rounded-[11px] bg-accent px-4 text-sm font-semibold text-white transition-colors hover:bg-indigo-800 sm:px-6">
          Найти
        </button>
      </div>
      {error && <p id="search-error" role="alert" className="mt-2 pl-1 text-sm font-medium text-rose-700">{error}</p>}
    </form>
  )
}
