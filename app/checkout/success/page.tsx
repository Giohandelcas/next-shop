import Link from 'next/link'

export default function SuccessPage() {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-6 text-center px-4">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl">
        ✓
      </div>
      <h1 className="text-3xl font-extrabold">¡Pedido confirmado!</h1>
      <p className="max-w-sm text-zinc-500">
        Tu pedido fue recibido correctamente. Recibirás un email con los detalles pronto.
      </p>
      <Link
        href="/"
        className="rounded-full bg-black px-8 py-3 text-sm font-bold text-white hover:bg-zinc-700 transition-colors"
      >
        Volver al inicio
      </Link>
    </div>
  )
}
