const colors: Record<string, string> = {
  beauty: 'bg-pink-50 text-pink-800 before:bg-pink-400',
  fragrances: 'bg-violet-50 text-violet-800 before:bg-violet-400',
  furniture: 'bg-amber-50 text-amber-900 before:bg-amber-500',
  groceries: 'bg-emerald-50 text-emerald-800 before:bg-emerald-500',
}

export default function CategoryLabel({ category }: { category: string }) {
  const color = colors[category] ?? 'bg-slate-100 text-slate-700 before:bg-slate-400'

  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[13px] font-medium before:size-1.5 before:rounded-full ${color}`}>
      {category}
    </span>
  )
}
