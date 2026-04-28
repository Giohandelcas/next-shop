'use client'

import { useCartStore } from '@/store/cart'
import type { Product } from '@/types'

export default function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem)

  return (
    <button
      onClick={() => addItem(product)}
      className="w-full rounded-full bg-black px-8 py-3 text-base font-bold text-white hover:bg-zinc-700 transition-colors"
    >
      Agregar al carrito
    </button>
  )
}
