import { signOut } from '@/auth'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const orders = await prisma.order.findMany({
    include: { items: true },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-extrabold">Órdenes</h1>
        <form
          action={async () => {
            'use server'
            await signOut({ redirectTo: '/admin/login' })
          }}
        >
          <button
            type="submit"
            className="rounded-full border border-zinc-300 px-4 py-1.5 text-sm hover:bg-zinc-100 transition-colors"
          >
            Cerrar sesión
          </button>
        </form>
      </div>

      {orders.length === 0 ? (
        <p className="py-20 text-center text-zinc-400">No hay órdenes aún.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border border-zinc-200 bg-white p-6"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="font-bold">{order.name}</p>
                  <p className="text-sm text-zinc-500">{order.email}</p>
                  <p className="text-sm text-zinc-400">{order.address}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-lg font-extrabold">${order.total.toFixed(2)}</p>
                  <p className="text-xs text-zinc-400">
                    {new Date(order.createdAt).toLocaleDateString('es', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
              <ul className="border-t border-zinc-100 pt-3 space-y-1">
                {order.items.map((item) => (
                  <li key={item.id} className="flex justify-between text-sm">
                    <span className="text-zinc-600 truncate max-w-[70%]">
                      {item.title} × {item.quantity}
                    </span>
                    <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
