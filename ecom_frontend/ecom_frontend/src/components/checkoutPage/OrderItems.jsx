// OrderItems.js
import React from 'react';
import styles from './OrderItems.module.css';
import {Link} from 'react-router-dom'

const OrderItems = ({cart}) => {
  const subtotal = cart ? Number(cart.cart_total || 0) : 0
  const discount = cart && cart.items ? cart.items.reduce((acc, item) => {
    const price = Number(item.product.price || 0)
    const salePrice = item.product.is_sale && item.product.sale_price ? Number(item.product.sale_price) : null
    if (salePrice !== null) {
      const perUnitDiscount = Math.max(price - salePrice, 0)
      return acc + perUnitDiscount * Number(item.quantity || 0)
    }
    return acc
  }, 0) : 0
  const grandTotal = Math.max(subtotal - discount, 0)
  return (
    <div className={styles.orderItemsContainer}>
      <h2 className={styles.sectionTitle}>Order Items</h2>
      
      <div className={styles.itemsTable}>
        <div className={styles.tableHeader}>
          <span>Product</span>
          <span>Price</span>
          <span>Quantity</span>
          <span>Total</span>
        </div>

        {cart.items.map(item => (
        <div className={styles.tableRow}>
          <div className={styles.productCell}>
            <span className={styles.productName}>{item.product.name}</span>
            <button className={styles.removeBtn}>Remove</button>
          </div>
          <div className={styles.priceCell}>ZAR{item.product.is_sale && item.product.sale_price ? item.product.sale_price : item.product.price}</div>
          <div className={styles.quantityCell}>
            <div className={styles.quantityControl}>
              <span className={styles.quantityValue}>{item.quantity}</span>
            </div>
          </div>
          <div className={styles.totalCell}>ZAR{(item.product.is_sale && item.product.sale_price ? item.product.sale_price : item.product.price)}</div>
        </div>            
        ))}

      </div>
      <Link to="/">
      <button className={styles.continueShoppingBtn}>Continue Shopping</button>
      </Link>
      
      <div className={styles.orderSummary}>
        <h3 className={styles.summaryTitle}>Order Summary</h3>
        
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
        
        <div className={styles.promoCode}>
          <input 
            type="text" 
            placeholder="Enter promo code" 
            className={styles.promoInput}
          />
          <button className={styles.applyBtn}>Apply</button>
        </div>
        
        <div className={styles.totalRow}>
          <span>Total</span>
          <span className={styles.grandTotal}>ZAR{grandTotal.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderItems;