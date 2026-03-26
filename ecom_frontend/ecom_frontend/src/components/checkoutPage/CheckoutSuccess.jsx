import React, { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { generateCartCode } from '../../GenerateCartCode.js'

const CheckoutSuccess = () => {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const paid = params.get('paid')
    const paidCode = params.get('cart_code')
    const current = localStorage.getItem('cart_code')
    if(paid === '1'){
      try{
        // Always rotate the cart code after a successful payment
        localStorage.removeItem('cart_code')
        const newCode = generateCartCode()
        localStorage.setItem('cart_code', newCode)
      }catch(e){}
    }
    navigate('/', { replace: true })
  }, [navigate, location.search])

  return <div style={{padding: 24}}>Processing your order... Redirecting.</div>
}

export default CheckoutSuccess