import React, { createContext, useCallback, useMemo, useState } from 'react'
import styles from './ToastProvider.module.css'

export const ToastContext = createContext({ showToast: () => {} })

let idCounter = 1

const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  const remove = useCallback((id) => {
    setToasts((ts) => ts.filter(t => t.id !== id))
  }, [])

  const showToast = useCallback((message, variant = 'success') => {
    const id = idCounter++
    setToasts((ts) => [...ts, { id, message, variant }])
    setTimeout(() => remove(id), 2500)
  }, [remove])

  const value = useMemo(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className={styles.container} aria-live="polite" aria-atomic="true">
        {toasts.map(t => (
          <div key={t.id} className={`${styles.toast} ${styles[t.variant] || ''}`}>
            <div className={styles.icon}>{t.variant === 'error' ? '!' : '✓'}</div>
            <div className={styles.text}>{t.message}</div>
            <button className={styles.close} onClick={() => remove(t.id)} aria-label="Close">×</button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export default ToastProvider


