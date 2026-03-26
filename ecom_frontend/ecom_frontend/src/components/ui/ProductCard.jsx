import React, { useContext } from 'react';
import styles from './ProductCard.module.css';
import { Link } from 'react-router-dom';
import api, { mediaUrl } from '../../api.js';
import { ToastContext } from './ToastProvider.jsx';
import { CartContext } from '../../context/CartContext.jsx';

const formatMoney = (value) => {
  const n = Number(value);
  if (Number.isFinite(n)) return `ZAR ${n}`;
  return value != null ? String(value) : '';
};

const ProductCard = ({ product }) => {
  const slug = (product.slug ?? '').trim();
  const { showToast } = useContext(ToastContext);
  const { incrementCartCount } = useContext(CartContext);
  const onSale =
    Boolean(product.is_sale && product.sale_price != null && product.sale_price !== '');

  const priceNum = Number(product.price);
  const saleNum = Number(product.sale_price);
  const percentOff =
    onSale && Number.isFinite(priceNum) && priceNum > 0 && Number.isFinite(saleNum)
      ? Math.round(((priceNum - saleNum) / priceNum) * 100)
      : null;

  const stopNavigate = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const addToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const cartCode = localStorage.getItem('cart_code');
    if (!cartCode) return;
    api.post('add_item/', { cart_code: cartCode, product_id: product.id })
      .then(() => {
        incrementCartCount()
        showToast('Added to cart', 'success')
      })
      .catch(() => showToast('Failed to add to cart', 'error'));
  };

  const description = product.description?.trim();

  return (
    <Link to={`product/${slug}`} className={styles.cardLink}>
      <article className={styles.productCard}>
        <div className={styles.imageContainer}>
          <img
            src={mediaUrl(product.image)}
            alt={product.name || 'Product'}
            className={styles.productImage}
          />

          {product.new && <div className={styles.badge}>New</div>}

          <div className={styles.actionButtons}>
            <button
              type="button"
              className={styles.wishlistButton}
              aria-label="Add to wishlist"
              onClick={stopNavigate}
            >
              <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"
                />
              </svg>
            </button>

            <button
              type="button"
              className={styles.quickViewButton}
              aria-label="Quick view"
              onClick={stopNavigate}
            >
              <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className={styles.productDetails}>
          {description ? (
            <p className={styles.productCategory}>{description}</p>
          ) : null}

          <h3 className={styles.productTitle}>{product.name}</h3>

          <div className={styles.priceContainer}>
            {onSale ? (
              <>
                <span className={styles.currentPrice}>{formatMoney(product.sale_price)}</span>
                <span className={styles.originalPrice}>{formatMoney(product.price)}</span>
                {percentOff != null && percentOff > 0 ? (
                  <span className={styles.discount}>{percentOff}% off</span>
                ) : null}
              </>
            ) : (
              <span className={styles.currentPrice}>{formatMoney(product.price)}</span>
            )}
          </div>

          <button
            type="button"
            className={styles.addToCartButton}
            onClick={addToCart}
          >
            <svg className={styles.cartIcon} viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"
              />
            </svg>
            Add to Cart
          </button>
        </div>
      </article>
    </Link>
  );
};

export default ProductCard;
