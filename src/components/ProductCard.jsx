import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { dispatch } = useCart()
  return (
    <article className="flex flex-col rounded-lg border border-slate-200 bg-white p-3">
      <Link to={`/product/${product.id}`} className="flex-1">
        <img src={product.thumbnail} alt={product.title} className="h-40 w-full object-contain" />
        <h2 className="mt-2 font-semibold">{product.title}</h2>
      </Link>
      <p className="my-2">${product.price}</p>
      <button
        onClick={() => dispatch({ type: 'add', product })}
        className="rounded bg-indigo-600 py-2 text-white hover:bg-indigo-800"
      >
        Add to cart
      </button>
    </article>
  )
}
