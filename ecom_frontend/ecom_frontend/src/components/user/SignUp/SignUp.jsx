import React, { useState } from 'react'
import styles from './SignUp.module.css'
import api from '../../../api.js'
import { useNavigate } from 'react-router-dom'

const SignUp = () => {
  const [form, setForm] = useState({
    username: '', email: '', password: '', first_name: '', last_name: '',
    city: '', state: '', address: '', phone: ''
  })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const onChange = (e) => setForm(prev => ({...prev, [e.target.name]: e.target.value}))

  const onSubmit = (e) => {
    e.preventDefault()
    setError('')
    if(!form.username || !form.email || !form.password){ setError('Username, Email, and Password are required'); return }
    api.post('register', form)
      .then(() => navigate('/Login'))
      .catch(err => setError(err?.response?.data ? JSON.stringify(err.response.data) : 'Registration failed'))
  }

  return (
    <div className={styles.page}>
      <form className={styles.card} onSubmit={onSubmit}>
        <h2 className={styles.title}>Create your account</h2>
        {error && <div className={styles.error}>{error}</div>}
        <div className={styles.row}><input name="username" placeholder="Username" value={form.username} onChange={onChange} required/></div>
        <div className={styles.row}><input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} required/></div>
        <div className={styles.row}><input name="password" type="password" placeholder="Password" value={form.password} onChange={onChange} required/></div>
        <div className={styles.rowGrid}>
          <input name="first_name" placeholder="First name" value={form.first_name} onChange={onChange}/>
          <input name="last_name" placeholder="Last name" value={form.last_name} onChange={onChange}/>
        </div>
        <div className={styles.row}><input name="address" placeholder="Address" value={form.address} onChange={onChange}/></div>
        <div className={styles.rowGrid}>
          <input name="city" placeholder="City" value={form.city} onChange={onChange}/>
          <input name="state" placeholder="State" value={form.state} onChange={onChange}/>
          <input name="phone" placeholder="Phone" value={form.phone} onChange={onChange}/>
        </div>
        <button className={styles.submit} type="submit">Sign Up</button>
      </form>
    </div>
  )
}

export default SignUp
