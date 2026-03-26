import React, {useEffect, useState} from 'react'
import styles from './Profile.module.css'
import api from '../../../api.js'

const Profile = () => {
  const [profile, setProfile] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [orders, setOrders] = useState([])

  useEffect(() => {
    api.get('profile')
      .then(res => setProfile(res.data))
      .catch(err => setError(err?.response?.data?.detail || 'Failed to load profile'))
  }, [])

  useEffect(() => {
    api.get('my_orders')
      .then(res => setOrders(res.data || []))
      .catch(() => setOrders([]))
  }, [])

  if(error){
    return <div className={styles.container}><p className={styles.error}>{error}</p></div>
  }

  if(!profile){
    return <div className={styles.container}><p>Loading profile...</p></div>
  }

  const onChange = (e) => setProfile(prev => ({...prev, [e.target.name]: e.target.value}))
  const onSave = () => {
    setSaving(true)
    const body = {
      email: profile.email,
      first_name: profile.first_name,
      last_name: profile.last_name,
      phone: profile.phone,
      address: profile.address,
      city: profile.city,
      state: profile.state,
    }
    api.patch('profile', body)
      .then(res => {
        setProfile(res.data)
        setShowSuccess(true)
        setTimeout(() => setShowSuccess(false), 2500)
      })
      .catch(err => setError(err?.response?.data ? JSON.stringify(err.response.data) : 'Failed to save'))
      .finally(() => setSaving(false))
  }

  return (
    <div className={styles.container}>
      {showSuccess && (
        <div className={styles.toast} role="status" aria-live="polite">
          <div className={styles.toastIcon}>✓</div>
          <div className={styles.toastContent}>
            <div className={styles.toastTitle}>Profile updated</div>
            <div className={styles.toastMsg}>Your changes were saved successfully.</div>
          </div>
          <button className={styles.toastClose} onClick={() => setShowSuccess(false)} aria-label="Close">×</button>
        </div>
      )}
      {/* Header */}
      <div className={styles.headerCard}>
        <div className={styles.avatar}> {profile.first_name?.[0] || profile.username?.[0] || 'U'} </div>
        <div className={styles.headerInfo}>
          <div className={styles.headerName}>{profile.first_name || ''} {profile.last_name || ''}</div>
          <div className={styles.headerHandle}>@{profile.username}</div>
        </div>
        <button className={styles.editBtn} onClick={() => document.querySelector('input[name="first_name"]').focus()}>Edit Profile</button>
      </div>

      {/* Info Grid */}
      <div className={styles.grid}>
        <div className={styles.card}>
          <div className={styles.cardTitle}>Personal Information</div>
        <div className={styles.row}><span className={styles.label}>Username:</span><span>{profile.username}</span></div>
          <div className={styles.row}><span className={styles.label}>First name</span><input className={styles.input} name="first_name" value={profile.first_name || ''} onChange={onChange}/></div>
          <div className={styles.row}><span className={styles.label}>Last name</span><input className={styles.input} name="last_name" value={profile.last_name || ''} onChange={onChange}/></div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardTitle}>Contact Information</div>
          <div className={styles.row}><span className={styles.label}>Email</span><input className={styles.input} name="email" value={profile.email || ''} onChange={onChange}/></div>
          <div className={styles.row}><span className={styles.label}>Phone</span><input className={styles.input} name="phone" value={profile.phone || ''} onChange={onChange}/></div>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitle}>Address Information</div>
        <div className={styles.row}><span className={styles.label}>Street Address</span><input className={styles.input} name="address" value={profile.address || ''} onChange={onChange}/></div>
        <div className={styles.row}><span className={styles.label}>City</span><input className={styles.input} name="city" value={profile.city || ''} onChange={onChange}/></div>
        <div className={styles.row}><span className={styles.label}>State</span><input className={styles.input} name="state" value={profile.state || ''} onChange={onChange}/></div>
      </div>

      <div className={styles.actions}><button className={styles.saveBtn} disabled={saving} onClick={onSave}>{saving ? 'Saving...' : 'Save changes'}</button></div>

      {/* Order History */}
      <div className={styles.card}>
        <div className={styles.cardTitle}>Order History</div>
        {orders.length === 0 ? (
          <div className={styles.empty}>No orders yet.</div>
        ) : (
          <div className={styles.orderList}>
            {orders.map(o => (
              <div key={o.id} className={styles.orderRow}>
                <div className={styles.orderCol}>Order #{o.id}</div>
                <div className={styles.orderCol}>{new Date(o.created_at).toLocaleString()}</div>
                <div className={styles.orderCol}>{o.status}</div>
                <div className={styles.orderCol}>ZAR{o.total_amount}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Profile


