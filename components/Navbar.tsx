import Link from 'next/link'
import CartIcon from './CartIcon'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight">
          ShopNext
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/catalog" className="hover:text-zinc-500 transition-colors">
            Catálogo
          </Link>
          <CartIcon />
        </div>
      </nav>
    </header>
  )
}
