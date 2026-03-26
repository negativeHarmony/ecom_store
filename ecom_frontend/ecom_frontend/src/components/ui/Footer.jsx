import React from 'react';
import styles from './Footer.module.css';


const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        
        {/* Main Footer Content */}
        <div className={styles.footerMain}>
          
          {/* Company Information */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>ShopEase</h3>
            <p className={styles.footerDescription}>
              Your one-stop destination for all your shopping needs. Quality products, competitive prices, and fast delivery.
            </p>
            <div className={styles.socialLinks}>
              <a href="#" aria-label="Facebook" className={styles.socialLink}>
                <svg className={styles.socialIcon} viewBox="0 0 24 24">
                  <path fill="currentColor" d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z"/>
                </svg>
              </a>
              <a href="#" aria-label="Twitter" className={styles.socialLink}>
                <svg className={styles.socialIcon} viewBox="0 0 24 24">
                  <path fill="currentColor" d="M23.44 4.83c-.8.36-1.66.6-2.56.71.94-.56 1.66-1.45 2-2.51-.88.52-1.85.9-2.9 1.1-.83-.88-2.01-1.43-3.3-1.43-2.5 0-4.55 2.04-4.55 4.54 0 .36.04.71.12 1.05-3.78-.19-7.12-2-9.36-4.75-.39.67-.62 1.45-.62 2.28 0 1.57.8 2.96 2.02 3.77-.75-.02-1.45-.23-2.05-.57v.06c0 2.2 1.56 4.03 3.64 4.44-.67.18-1.38.28-2.11.28-.51 0-1.02-.05-1.51-.14 1.02 3.19 3.98 5.52 7.48 5.58-2.74 2.15-6.2 3.43-9.96 3.43-.65 0-1.28-.04-1.91-.11 2.99 1.92 6.56 3.04 10.39 3.04 12.47 0 19.29-10.33 19.29-19.29 0-.29-.01-.59-.02-.88.68-.49 1.27-1.1 1.74-1.8z"/>
                </svg>
              </a>
              <a href="#" aria-label="Instagram" className={styles.socialLink}>
                <svg className={styles.socialIcon} viewBox="0 0 24 24">
                  <path fill="currentColor" d="M12 2.16c3.2 0 3.58.01 4.85.07 3.17.14 4.53 1.5 4.67 4.67.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.14 3.17-1.5 4.53-4.67 4.67-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.17-.14-4.53-1.5-4.67-4.67-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.14-3.17 1.5-4.53 4.67-4.67 1.27-.06 1.65-.07 4.85-.07zm0-2.16c-3.27 0-3.68.01-4.96.07-4.08.19-5.7 1.81-5.89 5.89-.06 1.28-.07 1.69-.07 4.96s.01 3.68.07 4.96c.19 4.08 1.81 5.7 5.89 5.89 1.28.06 1.69.07 4.96.07s3.68-.01 4.96-.07c4.08-.19 5.7-1.81 5.89-5.89.06-1.28.07-1.69.07-4.96s-.01-3.68-.07-4.96c-.19-4.08-1.81-5.7-5.89-5.89-1.28-.06-1.69-.07-4.96-.07zm0 5.84c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm6.54-10.5c-.8 0-1.44-.64-1.44-1.44s.64-1.44 1.44-1.44 1.44.64 1.44 1.44-.64 1.44-1.44 1.44z"/>
                </svg>
              </a>
              <a href="#" aria-label="YouTube" className={styles.socialLink}>
                <svg className={styles.socialIcon} viewBox="0 0 24 24">
                  <path fill="currentColor" d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14c-1.88-.5-9.38-.5-9.38-.5s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.87.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.54 15.57V8.43L15.82 12l-6.28 3.57z"/>
                </svg>
              </a>
            </div>
          </div>
          
          {/* Shop Categories */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>Shop</h3>
            <ul className={styles.footerLinks}>
              <li><a href="/categories/electronics">Electronics</a></li>
              <li><a href="/categories/fashion">Fashion</a></li>
              <li><a href="/categories/home">Home & Kitchen</a></li>
              <li><a href="/categories/beauty">Beauty & Health</a></li>
              <li><a href="/categories/sports">Sports & Fitness</a></li>
              <li><a href="/categories/books">Books & Media</a></li>
            </ul>
          </div>
          
          {/* Customer Service */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>Customer Service</h3>
            <ul className={styles.footerLinks}>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/shipping">Shipping Policy</a></li>
              <li><a href="/returns">Returns & Refunds</a></li>
              <li><a href="/track-order">Track Order</a></li>
              <li><a href="/warranty">Warranty</a></li>
            </ul>
          </div>
          
          {/* About & Policies */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>About</h3>
            <ul className={styles.footerLinks}>
              <li><a href="/about">About Us</a></li>
              <li><a href="/careers">Careers</a></li>
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms of Service</a></li>
              <li><a href="/blog">Blog</a></li>
              <li><a href="/press">Press</a></li>
            </ul>
          </div>
          
          {/* Newsletter Signup */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>Stay Updated</h3>
            <p className={styles.newsletterText}>Subscribe to our newsletter for updates</p>
            <div className={styles.newsletterForm}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className={styles.newsletterInput}
              />
              <button className={styles.newsletterButton}>Subscribe</button>
            </div>
            <div className={styles.paymentMethods}>
              <h4 className={styles.paymentTitle}>We Accept</h4>
              <div className={styles.paymentIcons}>
                <div className={styles.paymentIcon}>💳</div>
                <div className={styles.paymentIcon}>📱</div>
                <div className={styles.paymentIcon}>🏦</div>
                <div className={styles.paymentIcon}>🔒</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer Bottom */}
        <div className={styles.footerBottom}>
          <div className={styles.footerBottomContent}>
            <p className={styles.copyright}>
              &copy; {new Date().getFullYear()} ShopEase. All rights reserved.
            </p>
            <div className={styles.legalLinks}>
              <a href="/privacy">Privacy Policy</a>
              <span className={styles.separator}>|</span>
              <a href="/terms">Terms of Service</a>
              <span className={styles.separator}>|</span>
              <a href="/cookies">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;