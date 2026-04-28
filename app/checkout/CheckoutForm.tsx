'use client'

import { useActionState, useEffect, useState } from 'react'
import { useCartStore } from '@/store/cart'
import { createOrder } from './actions'
import type { CheckoutState } from './actions'

const initialState: CheckoutState = {}

export default function CheckoutForm() {
  const { items, total, clearCart } = useCartStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const [state, action, pending] = useActionState(createOrder, initialState)

  useEffect(() => {
    if (state.success) clearCart()
  }, [state.success, clearCart])

  const itemsJson = mounted
    ? JSON.stringify(
        items.map((i) => ({
          productId: i.product.id,
          title: i.product.title,
          price: i.product.price,
          quantity: i.quantity,
        }))
      )
    : '[]'

  function field(name: string) {
    const errors = state.errors?.[name]
    return errors ? (
      <p className="mt-1 text-xs text-red-500">{errors[0]}</p>
    ) : null
  }

  return (
    <form action={action} className="flex flex-col gap-5">
      <input type="hidden" name="items" value={itemsJson} />

      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-1">
          Nombre completo
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black"
          placeholder="Juan Pérez"
        />
        {field('name')}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-1">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black"
          placeholder="juan@ejemplo.com"
        />
        {field('email')}
      </div>

      <div>
        <label htmlFor="address" className="block text-sm font-medium mb-1">
          Dirección de envío
        </label>
        <textarea
          id="address"
          name="address"
          required
          rows={3}
          className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black resize-none"
          placeholder="Calle, número, ciudad, país"
        />
        {field('address')}
      </div>

      <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm space-y-1">
        {mounted && items.map((i) => (
          <div key={i.product.id} className="flex justify-between">
            <span className="truncate max-w-[70%] text-zinc-600">
              {i.product.title} × {i.quantity}
            </span>
            <span className="font-medium">${(i.product.price * i.quantity).toFixed(2)}</span>
          </div>
        ))}
        <div className="flex justify-between border-t border-zinc-200 pt-2 font-bold">
          <span>Total</span>
          <span>${mounted ? total().toFixed(2) : '0.00'}</span>
        </div>
      </div>

      <button
        type="submit"
        disabled={pending || items.length === 0}
        className="w-full rounded-full bg-black py-3 text-sm font-bold text-white hover:bg-zinc-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {pending ? 'Procesando...' : 'Confirmar pedido'}
      </button>
    </form>
  )
}
