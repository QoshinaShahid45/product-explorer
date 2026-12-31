export default function Filters({ search, onSearch, category, onCategory, categories }) {
  return (
    <div className="mb-4 flex flex-col gap-2 sm:flex-row">
      <input
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        placeholder="Search products"
        aria-label="Search products"
        className="flex-1 rounded border border-slate-300 bg-white p-2"
      />
      <select
        value={category}
        onChange={(e) => onCategory(e.target.value)}
        aria-label="Category"
        className="rounded border border-slate-300 bg-white p-2"
      >
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
    </div>
  )
}
