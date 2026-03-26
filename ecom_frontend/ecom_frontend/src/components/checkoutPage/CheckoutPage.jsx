// Checkout.js
import React from 'react';
import OrderItems from './OrderItems';
import Payment from './Payment';
import styles from './CheckoutPage.module.css';
import getCart from '../../GetCart.js';
import Loading from '../ui/Loading.jsx';
import ErrorPage from '../ui/ErrorPage.jsx';

const CheckoutPage = () => {
 const { error, loading, cart } = getCart();

  if (loading) {
    return <Loading />;
  }

  if (error || !cart || cart.items.length === 0) {
    return <ErrorPage message="There was an error loading your cart or your cart is empty." />;
  }

  return (
    <div className={styles.checkoutContainer}>
      <h1 className={styles.pageTitle}>Checkout</h1>
      <div className={styles.checkoutContent}>
        {/* We now know cart exists and has items */}
        <OrderItems cart={cart} />
        <Payment  cart={cart}/> {/* pass cart to payment aswell*/}
      </div>
    </div>
  );
};

export default CheckoutPage;