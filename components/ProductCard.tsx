'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCartStore } from '@/store/cart'
import type { Product } from '@/types'

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const addItem = useCartStore((s) => s.addItem)

  return (
    <div className="group flex flex-col rounded-2xl border border-zinc-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <Link href={`/products/${product.id}`} className="relative flex items-center justify-center h-52 bg-zinc-50 p-4">
        <Image
          src={product.image}
          alt={product.title}
          width={180}
          height={180}
          priority={priority}
          className="object-contain h-full w-auto group-hover:scale-105 transition-transform duration-300"
        />
      </Link>
      <div className="flex flex-col flex-1 gap-2 p-4">
        <span className="text-xs uppercase tracking-wide text-zinc-400">{product.category}</span>
        <Link href={`/products/${product.id}`} className="text-sm font-medium leading-snug line-clamp-2 hover:underline">
          {product.title}
        </Link>
        <div className="flex items-center gap-1 text-xs text-zinc-500">
          <span>★ {product.rating.rate}</span>
          <span>({product.rating.count})</span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
          <button
            onClick={() => addItem(product)}
            className="rounded-full bg-black px-4 py-1.5 text-xs font-semibold text-white hover:bg-zinc-700 transition-colors"
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  )
}
