import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api.js'
import styles from './NavBar.module.css'

const useDebounced = (value, delay=250) => {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}

const SearchBox = () => {
  const [term, setTerm] = useState('')
  const [open, setOpen] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const debounced = useDebounced(term, 250)
  const navigate = useNavigate()
  const wrapRef = useRef(null)

  useEffect(() => {
    const onClick = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false) }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    if (!debounced) { setSuggestions([]); return }
    api.get(`search?q=${encodeURIComponent(debounced)}&limit=8`)
      .then(res => setSuggestions(res.data.suggestions || []))
      .catch(() => setSuggestions([]))
  }, [debounced])

  const onSubmit = (e) => {
    e.preventDefault()
    if (!term.trim()) return
    setOpen(false)
    navigate(`/search?q=${encodeURIComponent(term.trim())}`)
  }

  return (
    <div className={styles.navbarSearch} ref={wrapRef}>
      <form className={styles.searchContainer} onSubmit={onSubmit}>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search for products, brands and more..."
          value={term}
          onFocus={() => setOpen(true)}
          onChange={(e) => setTerm(e.target.value)}
        />
        <button className={styles.searchButton} type="submit" aria-label="Search">
          <svg className={styles.searchIcon} viewBox="0 0 24 24">
            <path fill="currentColor" d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
          </svg>
        </button>
      </form>
      {open && suggestions.length > 0 && (
        <div className={styles.suggestions}>
          {suggestions.map((s, i) => (
            <button key={`${s}-${i}`} className={styles.suggestionItem} onMouseDown={(e) => { e.preventDefault(); navigate(`/search?q=${encodeURIComponent(s)}`); setOpen(false) }}>
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default SearchBox
