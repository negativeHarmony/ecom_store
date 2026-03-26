import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import styles from './CategorySidebar.module.css'
import api from '../../api.js'

const CategorySidebar = ({ isOpen, onClose }) => {
  const [open, setOpen] = useState(true) // single dropdown for now
  const [cats, setCats] = useState([])

  useEffect(() => {
    if (!isOpen) return
    api.get('categories').then(res => setCats(res.data || [])).catch(() => setCats([]))
  }, [isOpen])

  return (
    <>
      {isOpen && <div className={styles.overlay} onClick={onClose} />}
      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
        <div className={styles.header}>
          <div className={styles.title}>Browse Categories</div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">×</button>
        </div>

        <div className={styles.section}>
          <button className={styles.sectionHeader} onClick={() => setOpen(!open)} aria-expanded={open}>
            <span>Categories</span>
            <span className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}>▾</span>
          </button>
          {open && (
            <div className={styles.links}>
              {cats.map(c => (
                <Link key={c.id} to={`/categories/${c.slug}`} className={styles.link} onClick={onClose}>{c.name}</Link>
              ))}
            </div>
          )}
        </div>

        {/* Placeholder for future dropdown groups (e.g., Brands, Deals) */}
      </aside>
    </>
  )
}

export default CategorySidebar


