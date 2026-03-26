// src/components/CartLoading.jsx
import React from 'react';
import styles from './Loading.module.css';

const CartLoading = () => {
  return (
    <div className={styles.loadingContainer}>
      <div className={styles.loadingContent}>
        {/* Main shopping cart with blast animation */}
        <div className={styles.cartContainer}>
          <div className={styles.cart}>
            <div className={styles.cartBody}></div>
            <div className={styles.cartWheels}>
              <div className={styles.wheel}></div>
              <div className={styles.wheel}></div>
            </div>
            <div className={styles.cartHandle}></div>
          </div>
          
          {/* Motion lines for speed effect */}
          <div className={styles.motionLine}></div>
          <div className={styles.motionLine}></div>
          <div className={styles.motionLine}></div>
        </div>

        {/* Sparkle effects */}
        <div className={styles.sparkle}></div>
        <div className={styles.sparkle}></div>
        <div className={styles.sparkle}></div>

        {/* Loading text */}
        <div className={styles.loadingText}>
          <h2>Loading Your Shopping Adventure</h2>
          <p>Preparing something amazing for you...</p>
        </div>

        {/* Progress indicator */}
        <div className={styles.progressContainer}>
          <div className={styles.progressBar}></div>
        </div>
      </div>
    </div>
  );
};

export default CartLoading;