import CheckoutForm from './CheckoutForm'

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-12">
      <h1 className="mb-8 text-3xl font-extrabold">Checkout</h1>
      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <CheckoutForm />
      </div>
    </div>
  )
}
