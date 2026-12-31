import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { totalItems } = useCart()
  return (
    <nav className="sticky top-0 z-10 bg-indigo-700 text-white">
      <div className="mx-auto flex max-w-6xl justify-between p-4">
        <Link to="/" className="text-xl font-bold">Product Explorer</Link>
        <Link to="/cart">
          Cart <span className="rounded-full bg-amber-300 px-2 text-slate-900">{totalItems}</span>
        </Link>
      </div>
    </nav>
  )
}
