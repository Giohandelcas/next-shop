'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useTransition } from 'react'

type Props = {
  categories: string[]
}

export default function CatalogFilters({ categories }: Props) {
  const router = useRouter()
  const params = useSearchParams()
  const [isPending, startTransition] = useTransition()

  const activeCategory = params.get('category') ?? ''
  const activeMax = params.get('maxPrice') ?? ''

  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString())
    if (value) {
      next.set(key, value)
    } else {
      next.delete(key)
    }
    startTransition(() => router.push(`/catalog?${next.toString()}`))
  }

  return (
    <aside className={`flex flex-col gap-6 transition-opacity ${isPending ? 'opacity-50' : ''}`}>
      <div>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">Categoría</h3>
        <ul className="flex flex-col gap-1">
          <li>
            <button
              onClick={() => update('category', '')}
              className={`w-full rounded-lg px-3 py-2 text-left text-sm capitalize transition-colors ${
                !activeCategory ? 'bg-black text-white font-semibold' : 'hover:bg-zinc-100'
              }`}
            >
              Todas
            </button>
          </li>
          {categories.map((cat) => (
            <li key={cat}>
              <button
                onClick={() => update('category', cat)}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm capitalize transition-colors ${
                  activeCategory === cat ? 'bg-black text-white font-semibold' : 'hover:bg-zinc-100'
                }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">Precio máximo</h3>
        <div className="flex flex-col gap-2">
          {['25', '50', '100', '200', ''].map((price) => (
            <button
              key={price || 'all'}
              onClick={() => update('maxPrice', price)}
              className={`rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                activeMax === price ? 'bg-black text-white font-semibold' : 'hover:bg-zinc-100'
              }`}
            >
              {price ? `Hasta $${price}` : 'Todos los precios'}
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}
