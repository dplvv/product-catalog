import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center gap-5 py-16 text-center">
      <p className="text-7xl font-extrabold tracking-tighter text-accent">404</p>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Маршрут не найден</h1>
      <Link to="/" className="rounded-xl bg-accent px-5 py-3 font-semibold text-white hover:bg-indigo-800">
        Вернуться в каталог
      </Link>
    </div>
  )
}
