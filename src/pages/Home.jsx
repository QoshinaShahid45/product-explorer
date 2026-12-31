import { useState } from 'react'
import useFetch from '../hooks/useFetch'
import useDebounce from '../hooks/useDebounce'
import Filters from '../components/Filters'
import ProductCard from '../components/ProductCard'
import Status from '../components/Status'

export default function Home() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const debouncedSearch = useDebounce(search, 500)

  // limit=0 returns all products
  const { data, loading, error } = useFetch('https://dummyjson.com/products?limit=0')
  const products = data?.products ?? []
  const categories = [...new Set(products.map((p) => p.category))]

  const filtered = products.filter(
    (p) =>
      p.title.toLowerCase().includes(debouncedSearch.trim().toLowerCase()) &&
      (category === '' || p.category === category)
  )

  return (
    <>
      <Filters
        search={search}
        onSearch={setSearch}
        category={category}
        onCategory={setCategory}
        categories={categories}
      />
      <Status loading={loading} error={error} />
      {data && filtered.length === 0 && <p>No products match. Try another search or category.</p>}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  )
}
