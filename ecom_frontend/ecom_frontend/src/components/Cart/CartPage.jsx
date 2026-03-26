import styles from './CartPage.module.css';
import api, { mediaUrl } from '../../api.js';
import {Link} from 'react-router-dom';
import {useEffect, useState} from 'react'
import getCart from '../../GetCart.js';
import Loading from '../ui/Loading.jsx';
import ErrorPage from '../ui/ErrorPage.jsx';

export default function CartPage(){

    const {cartClear, setCartClear, error, setError, loading, setLoading, cart, setCart} = getCart()
    const [recs, setRecs] = useState([])

    const removeItem = (e, item_id) => {
      e.preventDefault()
      api.delete("remove_items", {
      params: {
      item_id: item_id
      
  }
}).then(res => {console.log(res); window.location.reload()}).catch(err => console.log(`the following error occured:`, err.message))
    }

    const clearCart = async (e, cart_id) => {
      const confirmClearCart = window.confirm("Are you sure you want to clear your cart. Doing so will clear the entire cart")
      if(confirmClearCart){
        await api.delete('clear_cart', {data: {cart_id: cart_id}})
        .then(res => {
        console.log(`FE success!, repsonse ${res}`)
      }).catch(err => {console.log(`the following error occured when whiping cart: ${err.message}`)})
      window.location.reload()
      }
      

    }

    const addProdAmount = (e, item_id) => {
      e.preventDefault()
      api.patch("update_item", {item_id: item_id, usage: "add"})
      .then(res => {console.log(res.message); window.location.reload()})
      .catch(err => {
        console.log(`the following error occured: ${err.message}`)
      })
    }  //function to add a product
    const minusProdAmount = (e, item_id) => {
      e.preventDefault()
      const itemToUpdate = cart.items.find(item => item.id ===item_id) //find specific item
      if(itemToUpdate && itemToUpdate.quantity > 0){
        api.patch("update_item", {item_id: item_id, usage: "minus"})
        .then(res => {console.log(res.message); window.location.reload()})
        .catch(err => {
          console.log(`the following error occured: ${err.message}`)
        })
      }
      else{
        console.log("Item not found or quantity is already 0") //note modify later to remove if item.quantity amount = 0
      }
    }


    // Compute discount (sum of per-item (price - sale_price) * qty when on sale)
    const discount = cart && cart.items ? cart.items.reduce((acc, item) => {
      const price = Number(item.product.price || 0)
      const salePrice = item.product.is_sale && item.product.sale_price ? Number(item.product.sale_price) : null
      if (salePrice !== null) {
        const perUnitDiscount = Math.max(price - salePrice, 0)
        return acc + perUnitDiscount * Number(item.quantity || 0)
      }
      return acc
    }, 0) : 0

    const subtotal = cart ? Number(cart.cart_total || 0) : 0
    const grandTotal = Math.max(subtotal - discount, 0)

    useEffect(() => {
      const code = localStorage.getItem('cart_code')
      if(!code) return
      api.get(`cart_recommendations?cart_code=${code}`)
        .then(res => setRecs(res.data.products || []))
        .catch(() => setRecs([]))
    }, [cart?.id])

    if (loading) {
        return <Loading />;
    }

    if (error) {
        return <ErrorPage />;
    }
    
    return(
        <div className={styles.cartPage}>
  <div className={styles.container}>
    <h1 className={styles.pageTitle}>Your Shopping Cart</h1>
    
    <div className={styles.cartLayout}>
      {/* Cart Items */}
      <div className={styles.cartItems}>
        <div className={styles.cartHeader}>
          <span className={styles.headerProduct}>Product</span>
          <span className={styles.headerPrice}>Price</span>
          <span className={styles.headerQuantity}>Quantity</span>
          <span className={styles.headerTotal}>Total</span>
        </div>
        
        {cart && cart.items.length > 0 ? (
          cart.items.map(item => (
          <div className={styles.cartItem} key={item.id}>
          <div className={styles.itemProduct}>
            <div className={styles.productImage}>
              <div className={styles.imagePlaceholder}>
                <img src={mediaUrl(item.product.image)} className={styles.myImage}></img>
              </div>
            </div>
            <div className={styles.productDetails}>
              <h3 className={styles.productName}>{item.product.name}</h3>
              <p className={styles.productBrand}>{item.product.brand}</p>
              <button className={styles.removeBtn} onClick={(e) => removeItem(e, item.id)}>Remove</button>
            </div>
          </div>
          <div className={styles.itemPrice}>
            <span className={styles.price}>ZAR{item.product.is_sale ? item.product.sale_price : item.product.price}</span>
            {item.product.is_sale && <span className={styles.originalPrice}>ZAR{item.product.price}</span>}
          </div>
          <div className={styles.itemQuantity}>
            <button className={styles.quantityBtn} onClick={(e) => minusProdAmount(e, item.id)}>-</button>
            <span className={`${styles.quantity}`}>{item.quantity}</span> {/* item for each individual products quantity*/}
            <button className={styles.quantityBtn} onClick={(e) => addProdAmount(e, item.id)}>+</button>
          </div>
          <div className={styles.itemTotal}>
            <span className={styles.total}>ZAR{item.total}</span>
          </div>
        </div>
        ))
        ) : (
          <div style={{ padding: '40px', textAlign: 'center' }}>
            <h3>Your cart is empty.</h3>
            <Link to="/" className={styles.continueShopping}>Start Shopping</Link>
          </div>
        )}
        
        <div className={styles.cartActions}>
          <Link to="/" className={styles.continueShopping}>Continue Shopping</Link>
          <button className={styles.clearCart} onClick={(e) => clearCart(e, cart.id)}>Clear Cart</button>
        </div>
      </div>
      
      {/* Order Summary */}
      <div className={styles.orderSummary}>
        <h2 className={styles.summaryTitle}>Order Summary</h2>
        
        <div className={styles.summaryRow}>
          <span>Subtotal ({cart ? cart.number_of_items : 0} items)</span>
          <span>ZAR{subtotal.toFixed(2)}</span>
        </div>
        
        <div className={styles.summaryRow}>
          <span>Shipping</span>
          <span className={styles.freeShipping}>Free</span>
        </div>
        
        <div className={styles.summaryRow}>
          <span>Discount</span>
          <span className={styles.discount}>-ZAR{discount.toFixed(2)}</span>
        </div>
        
        <div className={styles.summaryDivider}></div>
        
        <div className={`${styles.summaryRow} ${styles.totalRow}`}>
          <span>Total</span>
          <span>ZAR{grandTotal.toFixed(2)}</span>
        </div>
        
        <div className={styles.promoCode}>
          <input type="text" placeholder="Enter promo code" className={styles.promoInput} />
          <button className={styles.applyBtn}>Apply</button>
        </div>
        <Link to="/checkout">
          <button className={styles.checkoutBtn}>Proceed to Checkout</button>      
        </Link>
  
        
        <div className={styles.securityNote}>
          <span className={styles.lockIcon}>🔒</span>
          <span>Secure checkout. All transactions are encrypted and secure.</span>
        </div>
      </div>
    </div>
    
    {/* Frequently Bought Together - removed per request */}
    
    {/* You Might Also Like - based on cart categories */}
    {recs.length > 0 && (
    <div className={styles.youMightLike}>
      <h2 className={styles.sectionTitle}>You Might Also Like</h2>
      <div className={styles.productSuggestions}>
        {recs.map(p => (
          <Link key={p.id} to={`/product/${p.slug}`} style={{textDecoration:'none', color:'inherit'}}>
            <div className={styles.suggestionItem}>
              <div className={styles.suggestionImage}>
                <img src={mediaUrl(p.image)} alt={p.name} style={{maxWidth:'100%', maxHeight:'100%', objectFit:'contain'}}/>
              </div>
              <h4 className={styles.suggestionName}>{p.name}</h4>
              <div className={styles.suggestionPrice}>ZAR{p.is_sale && p.sale_price ? p.sale_price : p.price}</div>
              <button className={styles.addToCartBtn}>View</button>
            </div>
          </Link>
        ))}
      </div>
    </div>) }
  </div>
</div>
    )
}