import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import Status from '../components/Status'
import { useCart } from '../context/CartContext'

export default function ProductDetail() {
  const { id } = useParams()
  const { data: product, loading, error } = useFetch(`https://dummyjson.com/products/${id}`)
  const { dispatch } = useCart()

  if (loading || error) return <Status loading={loading} error={error} />

  return (
    <>
      <Link to="/" className="text-indigo-700 underline">Back to products</Link>
      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <img src={product.images[0]} alt={product.title} className="w-full rounded-lg bg-white" />
        <div>
          <h1 className="text-2xl font-bold">{product.title}</h1>
          <p className="my-2 text-slate-600">{product.category}, rated {product.rating}</p>
          <p>{product.description}</p>
          <p className="my-4 text-2xl">${product.price}</p>
          <button
            onClick={() => dispatch({ type: 'add', product })}
            className="rounded bg-indigo-600 px-6 py-2 text-white hover:bg-indigo-800"
          >
            Add to cart
          </button>
        </div>
      </div>
    </>
  )
}
