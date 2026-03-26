import styles from './ProductDetail.module.css';
import {useParams, Link} from 'react-router-dom';
import {useEffect, useState, useContext} from 'react';
import api, { mediaUrl } from "../../api.js"
import Loading from '../ui/Loading.jsx'
import ErrorPage from '../ui/ErrorPage.jsx';
import { ToastContext } from '../ui/ToastProvider.jsx'
import { CartContext } from '../../context/CartContext.jsx'

const ProductDetail = () => {

    const {slug} = useParams()
    const [product, setProduct] = useState(null)
    const [loading, setLoading]  = useState(true)
    const [error, setError] = useState(false)
    const [similarProducts, setSimilarProducts] = useState([])

    const cart_code = localStorage.getItem("cart_code")

    const { showToast } = useContext(ToastContext)
    const { incrementCartCount } = useContext(CartContext)

    const add_item = () => {
        const itemToAdd = {"cart_code": cart_code, "product_id": product.id};
        api.post('add_item/', itemToAdd)
        .then(res => {
            incrementCartCount()
            showToast('Added to cart', 'success')
        })
        .catch(err => {
            console.error("Error adding item to cart:", err)
            showToast('Failed to add to cart', 'error')
        })
    }

    useEffect(() => {
        // Reset state when slug changes to avoid showing stale data
        setProduct(null);
        setSimilarProducts([]);
        setLoading(true)
        setError(false)
        api.get(`product_detail/${slug}`)
        .then(res => {
            setProduct(res.data);
            setSimilarProducts(res.data.similar_products);
            console.log("Product detail loaded:", res.data);
        })
        .catch(err => {
            console.log(err)
            setError(true)
        }).finally(() => {
            setLoading(false)
        })
    }, [slug]);
    
    if(error){
        return(<ErrorPage/>)
    }

    if(loading){
        return(<Loading/>)
    }

    if (!product) {
        return <p>Product not found.</p>;
    }
    // Log the object by passing it as a separate argument to see its contents
    
    
    return(
        <div className={styles.productDetail}>
  <div className={styles.container}>
    {/* Breadcrumb */}
    <div className={styles.breadcrumb}>
      <span>Home</span> &gt; <span>Electronics</span> &gt; <span>Headphones</span> &gt; <span>Premium Wireless Headphones</span>
    </div>

    <div className={styles.productContent}>
      {/* Product Images */}
      <div className={styles.productGallery}>
        <div className={styles.mainImage}>
        <div className={styles.imagePlaceholder}>
            <img src={mediaUrl(product.image)}/>
        </div>
        </div>
        <div className={styles.thumbnailList}>
          <div className={`${styles.thumbnail} ${styles.active}`}>
            <div className={styles.thumbPlaceholder}>1</div>
          </div>
          <div className={styles.thumbnail}>
            <div className={styles.thumbPlaceholder}>2</div>
          </div>
          <div className={styles.thumbnail}>
            <div className={styles.thumbPlaceholder}>3</div>
          </div>
          <div className={styles.thumbnail}>
            <div className={styles.thumbPlaceholder}>4</div>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className={styles.productInfo}>
        <h1 className={styles.productTitle}>{product.name}</h1>
        <div className={styles.productBrand}>{product.brand}</div>
        
        <div className={styles.productRating}>
          <div className={styles.stars}>
            ★★★★☆
          </div>
          <span className={styles.ratingValue}>4.7</span>
          <span className={styles.reviewCount}>(1245 reviews)</span>
        </div>
        {product.is_sale && (
        <div className={styles.priceContainer}>
          <span className={styles.currentPrice}>ZAR{product.sale_price}</span>
          <span className={styles.originalPrice}>ZAR{product.price}</span>
          <span className={styles.discount}>{Math.round(((product.price - product.sale_price) / product.price) * 100)}% OFF!</span>
        </div>
        )}
        {!product.is_sale && (
            <div className={styles.priceContainer}>
                <span className={styles.currentPrice}>ORIGINAL PRICE ZAR{product.price}</span>
            </div>
        )}

        <div className={styles.productDescription}>
          <p>{product.description}</p>
        </div>

        {/* Color Selection */}
        <div className={styles.optionGroup}>
          <h3>Color: <span className={styles.selectedOption}>Black</span></h3>
          <div className={styles.colorOptions}>
            <div className={`${styles.colorOption} ${styles.active}`} style={{backgroundColor: 'black'}} title="Black"></div>
            <div className={styles.colorOption} style={{backgroundColor: 'silver'}} title="Silver"></div>
            <div className={styles.colorOption} style={{backgroundColor: 'navy'}} title="Navy"></div>
            <div className={styles.colorOption} style={{backgroundColor: 'red'}} title="Red"></div>
          </div>
        </div>

        {/* Quantity Selector */}
        <div className={styles.optionGroup}>
          <h3>Quantity</h3>
          <div className={styles.quantitySelector}>
            <button className={styles.quantityBtn}>-</button>
            <span className={styles.quantity}>1</span>
            <button className={styles.quantityBtn}>+</button>
          </div>
          <div className={styles.stockStatus}>15 in stock</div>
        </div>

        {/* Action Buttons */}
        <div className={styles.actionButtons}>
          <button className={styles.addToCartBtn} onClick={add_item} >
            Add to cart
          </button>
          <button className={styles.buyNowBtn}>Buy Now</button>
        </div>

        {/* Product SKU */}
        <div className={styles.productSku}>
          SKU: AUD-WH-2023-BK
        </div>
      </div>
    </div>

    {/* Product Details Tabs */}
    <div className={styles.productTabs}>
      <div className={styles.tabHeaders}>
        <button className={`${styles.tabHeader} ${styles.active}`}>Description</button>
        <button className={styles.tabHeader}>Features</button>
        <button className={styles.tabHeader}>Specifications</button>
        <button className={styles.tabHeader}>Reviews (1245)</button>
      </div>
      <div className={styles.tabContent}>
        <h3>Product Description</h3>
        <p>{product.description}</p>
        
        <h4>Key Features</h4>
        <ul className={styles.featuresList}>
          <li>Active Noise Cancellation</li>
          <li>30-hour battery life</li>
          <li>Bluetooth 5.0</li>
          <li>Memory foam ear cushions</li>
          <li>Voice assistant support</li>
        </ul>
      </div>
    </div>

    {/* Recently Viewed Products */}
    <div className={styles.relatedProducts}>
      <h2>You May Also Like</h2>
      <div className={styles.relatedGrid}>
        {similarProducts.map((item) => (
          <Link to={`/product/${item.slug}`} key={item.id}>
          <div key={item.id} className={styles.relatedItem}>
            <div className={styles.relatedImage}>
              <img src={mediaUrl(item.image)} alt={item.name} style={{width: '100%', height: 'auto'}} />
            </div>
            <h4>{item.name}</h4>
            <div className={styles.relatedPrice}>ZAR{item.price}</div>
          </div>
          </Link>
        ))}
      </div>
    </div>
  </div>
</div>

    )
}
export default ProductDetail