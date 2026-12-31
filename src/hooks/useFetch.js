import { useEffect, useState } from 'react'

export default function useFetch(url) {
  const [state, setState] = useState({ url: null, data: null, error: null })

  useEffect(() => {
    const controller = new AbortController()

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`)
        return res.json()
      })
      .then((data) => setState({ url, data, error: null }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ url, data: null, error: err.message })
      })

    return () => controller.abort()
  }, [url])

  // still loading if the stored result belongs to a different url
  const loading = state.url !== url
  return { data: loading ? null : state.data, error: loading ? null : state.error, loading }
}
