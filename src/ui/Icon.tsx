const paths = {
  search: 'M20.5 20.5 16 16 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z',
  close: 'M6 6 18 18 M6 18 18 6',
  sort: 'M8 20V4m0 0L4 8m4-4 4 4m4-4v16m0 0-4-4m4 4 4-4',
  down: 'm6 9 6 6 6-6',
  right: 'M4 12h16m-6-6 6 6-6 6',
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  heart: 'M20.5 5.6a5.4 5.4 0 0 0-7.7 0l-.8.8-.8-.8a5.4 5.4 0 0 0-7.7 7.6L12 21l8.5-7.8a5.4 5.4 0 0 0 0-7.6Z',
}

interface IconProps {
  name: keyof typeof paths
  className?: string
}

export default function Icon({ name, className = 'size-5' }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={paths[name]} />
    </svg>
  )
}
