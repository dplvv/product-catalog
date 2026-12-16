import type { RequestStatus } from '../types'

interface RequestStateProps {
  status: Exclude<RequestStatus, 'ready'>
}

export default function RequestState({ status }: RequestStateProps) {
  const loading = status === 'loading'

  return (
    <div
      className="flex min-h-60 flex-col items-center justify-center gap-4 rounded-2xl border border-line bg-white px-5 text-center"
      role={loading ? 'status' : 'alert'}
    >
      {loading ? (
        <span aria-hidden="true" className="size-8 rounded-full border-[3px] border-accent-soft border-t-accent motion-safe:animate-spin" />
      ) : (
        <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-rose-50 text-2xl font-bold text-rose-700">!</span>
      )}
      <p className="text-lg font-semibold">
        {loading ? 'Загрузка товаров…' : 'Не удалось загрузить товары'}
      </p>
      {!loading && <p className="text-muted">Проверьте подключение к интернету и обновите страницу.</p>}
    </div>
  )
}
