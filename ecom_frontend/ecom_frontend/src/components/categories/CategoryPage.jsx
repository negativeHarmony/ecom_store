import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import api, { mediaUrl } from '../../api.js'
import styles from './CategoryPage.module.css'

const CategoryPage = () => {
  const { slug } = useParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')
    api.get(`categories/${slug}`)
      .then(res => {
        setProducts(res.data.products || [])
        setLoading(false)
      })
      .catch(err => {
        setError('Failed to load category')
        setLoading(false)
      })
  }, [slug])

  if (loading) return <div className={styles.page}><div className={styles.loading}>Loading...</div></div>
  if (error) return <div className={styles.page}><div className={styles.error}>{error}</div></div>

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h2 className={styles.title}>{slug?.charAt(0).toUpperCase() + slug?.slice(1)}</h2>
        <Link to="/" className={styles.back}>Home</Link>
      </div>
      {products.length === 0 ? (
        <div className={styles.empty}>No products found.</div>
      ) : (
        <div className={styles.grid}>
          {products.map(p => (
            <Link key={p.id} to={`/product/${p.slug}`} className={styles.card}>
              <div className={styles.imageWrap}>
                <img src={mediaUrl(p.image)} alt={p.name} />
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

export default CategoryPage


