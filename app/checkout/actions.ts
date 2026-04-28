'use server'

import { z } from 'zod'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/db'

const schema = z.object({
  name: z.string().min(2, 'El nombre es demasiado corto'),
  email: z.string().email('Email inválido'),
  address: z.string().min(10, 'La dirección es demasiado corta'),
  items: z.string(),
})

export type CheckoutState = {
  errors?: Record<string, string[]>
  success?: boolean
}

export async function createOrder(
  _prev: CheckoutState,
  formData: FormData
): Promise<CheckoutState> {
  const raw = {
    name: formData.get('name'),
    email: formData.get('email'),
    address: formData.get('address'),
    items: formData.get('items'),
  }

  const parsed = schema.safeParse(raw)
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors }
  }

  const { name, email, address, items: itemsJson } = parsed.data
  const items = JSON.parse(itemsJson) as Array<{
    productId: number
    title: string
    price: number
    quantity: number
  }>

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  await prisma.order.create({
    data: {
      name,
      email,
      address,
      total,
      items: {
        create: items.map((i) => ({
          productId: i.productId,
          title: i.title,
          price: i.price,
          quantity: i.quantity,
        })),
      },
    },
  })

  redirect('/checkout/success')
}
