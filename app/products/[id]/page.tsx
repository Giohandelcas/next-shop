import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProduct, getProducts } from '@/lib/api'
import AddToCartButton from './AddToCartButton'

type Props = {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map((p) => ({ id: String(p.id) }))
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  const product = await getProduct(Number(id)).catch(() => null)
  if (!product) notFound()

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <Link href="/catalog" className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-black transition-colors">
        ← Volver al catálogo
      </Link>

      <div className="grid gap-12 md:grid-cols-2">
        {/* Image */}
        <div className="flex items-center justify-center rounded-2xl border border-zinc-200 bg-white p-10">
          <Image
            src={product.image}
            alt={product.title}
            width={320}
            height={320}
            className="object-contain max-h-80 w-auto"
            priority
          />
        </div>

        {/* Info */}
        <div className="flex flex-col gap-4">
          <span className="text-sm uppercase tracking-wide text-zinc-400">{product.category}</span>
          <h1 className="text-2xl font-bold leading-snug">{product.title}</h1>

          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <span>★ {product.rating.rate}</span>
            <span className="text-zinc-300">|</span>
            <span>{product.rating.count} reseñas</span>
          </div>

          <p className="text-3xl font-extrabold">${product.price.toFixed(2)}</p>

          <p className="text-sm leading-relaxed text-zinc-600">{product.description}</p>

          <div className="mt-4">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </div>
  )
}
