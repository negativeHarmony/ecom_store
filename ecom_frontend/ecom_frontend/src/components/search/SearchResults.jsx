import React, { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import api, { mediaUrl } from '../../api.js'
import styles from './SearchResults.module.css'

const SearchResults = () => {
  const [params] = useSearchParams()
  const q = params.get('q') || ''
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!q) return
    setLoading(true)
    api.get(`search?q=${encodeURIComponent(q)}`)
      .then(res => setProducts(res.data.products || []))
      .finally(() => setLoading(false))
  }, [q])

  return (
    <div className={styles.page}>
      <h2 className={styles.heading}>Search results for &ldquo;{q}&rdquo;</h2>
      {loading ? (
        <div className={styles.loading}>Loading...</div>
      ) : products.length === 0 ? (
        <div className={styles.empty}>No products found.</div>
      ) : (
        <div className={styles.grid}>
          {products.map(p => (
            <Link key={p.id} to={`/product/${p.slug}`} className={styles.card}>
              <div className={styles.imageWrap}>
                <img alt={p.name} src={mediaUrl(p.image)} />
              </div>
              <div className={styles.info}>
                <div className={styles.name}>{p.name}</div>
                <div className={styles.brand}>{p.brand}</div>
                <div className={styles.price}>ZAR {p.is_sale && p.sale_price ? p.sale_price : p.price}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default SearchResults
