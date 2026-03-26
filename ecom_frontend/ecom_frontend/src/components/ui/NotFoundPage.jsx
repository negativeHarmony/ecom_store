import { Link } from 'react-router-dom'
import styles from './NotFoundPage.module.css'

export default function NotFound() {
  return (
    <div className={styles.page}>
      <h1 className={styles.code}>404</h1>
      <h2 className={styles.title}>Page Not Found</h2>
      <p className={styles.message}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className={styles.link}>Back to Home</Link>
    </div>
  )
}
