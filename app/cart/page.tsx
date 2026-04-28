'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useCartStore } from '@/store/cart'

export default function CartPage() {
  const { items, removeItem, updateQuantity, total } = useCartStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) return null

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-4">
        <p className="text-2xl font-bold">Tu carrito está vacío</p>
        <Link
          href="/catalog"
          className="rounded-full bg-black px-6 py-2.5 text-sm font-semibold text-white hover:bg-zinc-700 transition-colors"
        >
          Ver catálogo
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-8 text-3xl font-extrabold">Carrito</h1>

      <div className="flex flex-col gap-4 mb-10">
        {items.map(({ product, quantity }) => (
          <div
            key={product.id}
            className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-4"
          >
            <Link href={`/products/${product.id}`} className="shrink-0">
              <Image
                src={product.image}
                alt={product.title}
                width={72}
                height={72}
                className="object-contain h-18 w-18"
              />
            </Link>

            <div className="flex-1 min-w-0">
              <Link href={`/products/${product.id}`} className="text-sm font-medium line-clamp-2 hover:underline">
                {product.title}
              </Link>
              <p className="mt-1 text-sm font-bold">${product.price.toFixed(2)}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(product.id, quantity - 1)}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-300 text-sm hover:bg-zinc-100 transition-colors"
              >
                −
              </button>
              <span className="w-6 text-center text-sm font-semibold">{quantity}</span>
              <button
                onClick={() => updateQuantity(product.id, quantity + 1)}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-300 text-sm hover:bg-zinc-100 transition-colors"
              >
                +
              </button>
            </div>

            <p className="w-20 text-right font-semibold text-sm">
              ${(product.price * quantity).toFixed(2)}
            </p>

            <button
              onClick={() => removeItem(product.id)}
              className="text-zinc-400 hover:text-red-500 transition-colors text-lg leading-none"
              aria-label="Eliminar"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 flex flex-col gap-4">
        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>${total().toFixed(2)}</span>
        </div>
        <Link
          href="/checkout"
          className="w-full rounded-full bg-black py-3 text-center text-sm font-bold text-white hover:bg-zinc-700 transition-colors"
        >
          Proceder al checkout →
        </Link>
      </div>
    </div>
  )
}
