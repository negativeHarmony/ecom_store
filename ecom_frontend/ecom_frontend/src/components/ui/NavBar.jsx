import React, { useState, useContext } from 'react'
import styles from './NavBar.module.css'
import { Link } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext.jsx'
import { CartContext } from '../../context/CartContext.jsx'
import CategorySidebar from './CategorySidebar.jsx'
import SearchBox from './SearchBox.jsx'
import { ThemeContext } from '../../context/ThemeContext.jsx'
import { ToastContext } from './ToastProvider.jsx'

const Navbar = () => {

  const {isAuthenticated, setIsAuthenticated, username, setUsername} = useContext(AuthContext)
  const { cartCount } = useContext(CartContext)
  const { theme, toggleTheme } = useContext(ThemeContext)
  const { showToast } = useContext(ToastContext)

  const logout = () => {
    localStorage.removeItem("access")
    localStorage.removeItem("refresh")
    setUsername("")
    setIsAuthenticated(false)
    showToast('Signed out', 'info')
  }

  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <nav className={styles.navbar}>
      <CategorySidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className={styles.navbarContainer}>
        {/* Logo */}
        <div className={styles.navbarLogo}>
          <Link to="/">ShopEase</Link>
        </div>

        {/* Search Bar */}
        <SearchBox />

        {/* Navigation Items */}
        <div className={styles.navbarItems}>
          <div className={styles.navItem}>
            <button className={styles.navLink} onClick={toggleTheme} aria-label="Toggle theme">
              <svg className={styles.navIcon} viewBox="0 0 24 24">
                <path fill="currentColor" d="M12 3.1A1 1 0 0 1 13 2a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V3.1zM5.64 5.64a1 1 0 0 1 1.41 0l1.41 1.41a1 1 0 1 1-1.41 1.41L5.64 7.05a1 1 0 0 1 0-1.41zM2 13a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1zm16 0a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2h-2a1 1 0 0 1-1-1zM5.64 18.36a1 1 0 0 1 0-1.41l1.41-1.41a1 1 0 1 1 1.41 1.41L7.05 18.36a1 1 0 0 1-1.41 0zM11 19v2a1 1 0 1 1-2 0v-2a1 1 0 1 1 2 0zm5.66-11.95 1.41-1.41a1 1 0 1 1 1.41 1.41l-1.41 1.41a1 1 0 1 1-1.41-1.41zM12 6a6 6 0 1 0 6 6 6.006 6.006 0 0 0-6-6z"/>
              </svg>
              <span className={styles.navText}>{theme === 'dark' ? 'Dark' : 'Light'}</span>
            </button>
          </div>
          <div className={styles.navItem}>
            <button className={styles.navLink} onClick={() => setSidebarOpen(true)}>
              <svg className={styles.navIcon} viewBox="0 0 24 24">
                <path fill="currentColor" d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
              </svg>
              <span className={styles.navText}>Categories</span>
            </button>
          </div>
          <Link to='/profile'>
          <div className={styles.navItem}>
            <div className={styles.navLink}>
              <svg className={styles.navIcon} viewBox="0 0 24 24">
                <path fill="currentColor" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
              <span className={styles.navText}>{username}</span> 
            </div>
          </div>
          </Link>

          <Link to='/wishlist'>
          <div className={styles.navItem}>
            <div className={styles.navLink}>
              <svg className={styles.navIcon} viewBox="0 0 24 24">
                <path fill="currentColor" d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z" />
              </svg>
              <span className={styles.navText}>Wishlist</span>
            </div>
          </div>
          </Link>

        <Link to='/cart'>
          <div className={styles.navItem}>
              <div className={styles.navLink}>
                <div className={styles.cartContainer}>
                  <svg className={styles.navIcon} viewBox="0 0 24 24">
                    <path fill="currentColor" d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                  </svg>
                  <span className={styles.cartCount}>{cartCount}</span>
                </div>
                <span className={styles.navText}>Cart</span>
              </div>
          </div>
        </Link>
        
        {isAuthenticated ? 
        (
          <div className={styles.navItem}>
            <button className={styles.navLink} onClick={logout}>
              <svg className={styles.navIcon} viewBox="0 0 24 24">
                <path fill="currentColor" d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zm-5 8c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
              </svg>
              <span className={styles.navText}>sign out</span>
            </button>
          </div>
        ) : 
        (
          <Link to='/login'>
            <div className={styles.navItem}>
              <div className={styles.navLink}>
                <svg className={styles.navIcon} viewBox="0 0 24 24">
                  <path fill="currentColor" d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zm-5 8c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
                </svg>
                <span className={styles.navText}>sign In</span>
              </div>
            </div>
          </Link>
        ) }


        </div>
      </div>

      {/* Secondary Navigation removed in favor of sidebar */}
    </nav>
  );
};

export default Navbar;