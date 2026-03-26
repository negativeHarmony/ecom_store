// Payment.js
import React from 'react';
import styles from './Payment.module.css';
import api from '../../api.js'
import {useState, useEffect} from 'react'
import { useNavigate} from 'react-router-dom'

const Payment = ({cart}) => {
  const [redirect, setRedirect] = useState(null)
  const [contactEmail, setContactEmail] = useState("")
  const [contactPhone, setContactPhone] = useState("")
  const [shipFirstName, setShipFirstName] = useState("")
  const [shipLastName, setShipLastName] = useState("")
  const [shipAddress, setShipAddress] = useState("")
  const [shipCity, setShipCity] = useState("")
  const [shipState, setShipState] = useState("")
  const [shipPostal, setShipPostal] = useState("")
  const navigate = useNavigate()

  useEffect(() => { //next to do. webhooks to redirect after successful, python backend tweeeks, how navigate working here
    if(redirect){
      window.location.href = redirect //used to go to the redirect url to pay 
    }
  }, [redirect, navigate])

  // Autofill from backend profile if logged in
  useEffect(() => {
    api.get('profile')
      .then(res => {
        const p = res.data || {}
        setContactEmail(p.email || "")
        setContactPhone(p.phone || "")
        setShipFirstName(p.first_name || "")
        setShipLastName(p.last_name || "")
        setShipAddress(p.address || "")
        setShipCity(p.city || "")
        setShipState(p.state || "")
      })
      .catch(() => {})
  }, [])

  // on payment send api request to backend to create checkout with shipping/contact
  const payNow = (cart_id) => {
    const contact_email = contactEmail
    const contact_phone = contactPhone
    const shipping_first_name = shipFirstName
    const shipping_last_name = shipLastName
    const shipping_address = shipAddress
    const shipping_city = shipCity
    const shipping_state = shipState
    const shipping_postal_code = shipPostal

    if(!contact_email || !shipping_first_name || !shipping_last_name || !shipping_address || !shipping_city || !shipping_postal_code){
      alert('Please complete all required contact and shipping fields')
      return
    }

    api.post("payment", {"cart_id": cart_id, contact_email, contact_phone, shipping_first_name, shipping_last_name, shipping_address, shipping_city, shipping_state, shipping_postal_code})
    .then(res => {
        console.log(res.data)
        setRedirect(res.data.yoco_redirect_url) // set redirect to the redirect url
        
      })
    .catch(err => err.message)
  }

  // Temporary: simulate successful payment by calling confirm_order
  const simulateSuccess = (cart_code) => {
    api.post('confirm_order', { cart_code })
      .then(res => {
        console.log('Order created', res.data)
        navigate('/checkout/success')
      })
      .catch(err => console.log(err?.response?.data || err.message))
  }
  return (
    <div className={styles.paymentContainer}>
      <h2 className={styles.sectionTitle}>Payment Information</h2>
      
      <div className={styles.paymentForm}>
        <div className={styles.formSection}>
          <h3 className={styles.formTitle}>Contact Information</h3>
          <input 
            type="email" 
            placeholder="Email Address" 
            className={styles.formInput}
            id="contact_email" required
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
          />
          <input 
            type="tel" 
            placeholder="Phone Number (optional)" 
            className={styles.formInput}
            id="contact_phone"
            value={contactPhone}
            onChange={(e) => setContactPhone(e.target.value)}
          />
        </div>
        
        <div className={styles.formSection}>
          <h3 className={styles.formTitle}>Shipping Address</h3>
          <div className={styles.formRow}>
            <input 
              type="text" 
              placeholder="First Name" 
              className={styles.formInput}
              id="ship_fn" required
              value={shipFirstName}
              onChange={(e) => setShipFirstName(e.target.value)}
            />
            <input 
              type="text" 
              placeholder="Last Name" 
              className={styles.formInput}
              id="ship_ln" required
              value={shipLastName}
              onChange={(e) => setShipLastName(e.target.value)}
            />
          </div>
          <input 
            type="text" 
            placeholder="Address" 
            className={styles.formInput}
            id="ship_addr" required
            value={shipAddress}
            onChange={(e) => setShipAddress(e.target.value)}
          />
          <input 
            type="text" 
            placeholder="Apartment, suite, etc. (optional)" 
            className={styles.formInput}
          />
          <div className={styles.formRow}>
            <input 
              type="text" 
              placeholder="City" 
              className={styles.formInput}
              id="ship_city" required
              value={shipCity}
              onChange={(e) => setShipCity(e.target.value)}
            />
            <input 
              type="text" 
              placeholder="Postal Code" 
              className={styles.formInput}
              id="ship_pc" required
              value={shipPostal}
              onChange={(e) => setShipPostal(e.target.value)}
            />
          </div>
          <input 
            type="text" 
            placeholder="State / Province" 
            className={styles.formInput}
            id="ship_state"
            value={shipState}
            onChange={(e) => setShipState(e.target.value)}
          />
          <select className={styles.formSelect}>
            <option value="">Country/Region</option>
            <option value="ZA">South Africa</option>
          </select>
        </div>
        
        <button className={styles.payNowBtn} onClick={() => payNow(cart.id)}>Pay Now</button>
        <button className={styles.payNowBtn} style={{marginLeft: '12px'}} onClick={() => simulateSuccess(localStorage.getItem('cart_code'))}>Simulate Payment Success</button>
        
        <p className={styles.securityNote}>
          <span className={styles.lockIcon}>🔒</span>
          Secure checkout. All transactions are encrypted and secure.
        </p>
      </div>
    </div>
  );
};

export default Payment;