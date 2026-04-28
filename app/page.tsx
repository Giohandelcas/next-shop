import Link from 'next/link'
import { getProducts } from '@/lib/api'
import ProductCard from '@/components/ProductCard'

export default async function HomePage() {
  const products = await getProducts()
  const featured = products.slice(0, 8)

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      {/* Hero */}
      <section className="mb-14 rounded-3xl bg-black px-10 py-16 text-white">
        <p className="mb-2 text-sm uppercase tracking-widest text-zinc-400">Bienvenido a</p>
        <h1 className="mb-4 text-5xl font-extrabold tracking-tight">ShopNext</h1>
        <p className="mb-8 max-w-md text-zinc-300">
          Los mejores productos al mejor precio. Envío gratis en pedidos mayores a $50.
        </p>
        <Link
          href="/catalog"
          className="inline-block rounded-full bg-white px-8 py-3 text-sm font-bold text-black hover:bg-zinc-200 transition-colors"
        >
          Ver catálogo completo →
        </Link>
      </section>

      {/* Featured products */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Productos destacados</h2>
          <Link href="/catalog" className="text-sm font-medium text-zinc-500 hover:text-black transition-colors">
            Ver todos →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} priority={i === 0} />
          ))}
        </div>
      </section>
    </div>
  )
}
