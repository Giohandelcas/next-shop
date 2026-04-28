import { Suspense } from 'react'
import { getCategories, getProducts, getProductsByCategory } from '@/lib/api'
import ProductCard from '@/components/ProductCard'
import CatalogFilters from './CatalogFilters'

type Props = {
  searchParams: Promise<{ category?: string; maxPrice?: string }>
}

export default async function CatalogPage({ searchParams }: Props) {
  const { category, maxPrice } = await searchParams

  const [categories, rawProducts] = await Promise.all([
    getCategories(),
    category ? getProductsByCategory(category) : getProducts(),
  ])

  const products = maxPrice
    ? rawProducts.filter((p) => p.price <= Number(maxPrice))
    : rawProducts

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-extrabold">Catálogo</h1>
      <div className="flex gap-8">
        <Suspense>
          <CatalogFilters categories={categories} />
        </Suspense>
        <div className="flex-1">
          {products.length === 0 ? (
            <p className="py-20 text-center text-zinc-400">No se encontraron productos.</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {products.map((product, i) => (
                <ProductCard key={product.id} product={product} priority={i === 0} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
