import React from 'react';
import ProductCard from '../components/ui/ProductCard.jsx'; // Your existing component
import styles from './ProductGrid.module.css';

const ProductGrid = ({products}) => {
  return (
    <div className={styles.productGrid}>
      <div className={styles.gridContainer}>
        {products.map(product => (
          <ProductCard key={product.id} product={product}/>
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;