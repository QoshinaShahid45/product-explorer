export default function Status({ loading, error }) {
  if (loading) return <p className="py-10 text-center">Loading...</p>
  if (error) {
    return (
      <p role="alert" className="py-10 text-center text-red-600">
        {error}. Check your connection and refresh the page.
      </p>
    )
  }
  return null
}
