import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cart, dispatch, totalPrice } = useCart()

  if (cart.length === 0) {
    return <p>Your cart is empty. <Link to="/" className="underline">Browse products</Link></p>
  }

  return (
    <>
      {cart.map((item) => (
        <div key={item.id} className="mb-3 flex flex-wrap items-center gap-3 rounded-lg bg-white p-3">
          <img src={item.thumbnail} alt={item.title} className="h-16 w-16 object-contain" />
          <p className="flex-1">{item.title}<br />${item.price}</p>
          <input
            type="number"
            min="1"
            value={item.quantity}
            aria-label={`Quantity of ${item.title}`}
            onChange={(e) =>
              dispatch({ type: 'update', id: item.id, quantity: Math.floor(Number(e.target.value)) })
            }
            className="w-16 rounded border border-slate-300 p-1"
          />
          <button onClick={() => dispatch({ type: 'remove', id: item.id })} className="text-red-600">
            Remove
          </button>
        </div>
      ))}
      <p className="text-right text-xl font-bold">Total: ${totalPrice.toFixed(2)}</p>
    </>
  )
}
