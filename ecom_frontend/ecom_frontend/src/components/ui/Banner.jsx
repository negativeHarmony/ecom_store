import React, { useState, useEffect } from 'react';
import styles from './Banner.module.css';
import api, { mediaUrl } from '../../api.js'

const Banner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [banners, setBanners] = useState([]);

  useEffect(() => {
    api.get('banners')
      .then(res => setBanners(res.data || []))
      .catch(() => setBanners([]))
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      // Start transition
      setIsTransitioning(true);
      
      // After transition completes, update index and reset transition state
      setTimeout(() => {
        const total = (banners.length || 0) || 3
        setCurrentIndex((prevIndex) => (prevIndex + 1) % total);
        setIsTransitioning(false);
      }, 500); // Match transition duration
    }, 10000);
    
    return () => clearInterval(interval);
  }, [banners.length]);

  const nextIndex = (currentIndex + 1) % ((banners.length || 0) || 3);
  const imgAt = (index) => {
    if(banners.length > 0){ return mediaUrl(banners[index % banners.length].image) }
    const fallback = ["/banner2.jpg", "/banner4.jpg", "/banner5.webp"]
    return fallback[index % fallback.length]
  }
  const titleAt = (index) => (banners.length > 0 ? (banners[index % banners.length].title || 'Amazing Deals') : 'Amazing Deals')
  const subtitleAt = (index) => (banners.length > 0 ? (banners[index % banners.length].subtitle || 'Shop the latest trends') : 'Shop the latest trends')
  const ctaTextAt = (index) => (banners.length > 0 ? (banners[index % banners.length].cta_text || 'Shop Now') : 'Shop Now')
  const ctaLinkAt = (index) => (banners.length > 0 ? (banners[index % banners.length].cta_link || '#') : '#')

  return (
    <div className={styles.banner}>
      <div className={styles.bannerContainer}>
        {/* Current Banner */}
        <div className={`${styles.bannerItem} ${styles.current} ${isTransitioning ? styles.slideOut : ''}`}>
          <img src={imgAt(currentIndex)} alt="Special offers" className={styles.bannerImage} />
          <div className={styles.bannerOverlay}></div>
          <div className={styles.bannerContent}>
            <h2 className={styles.bannerTitle}>{titleAt(currentIndex)}</h2>
            <p className={styles.bannerText}>{subtitleAt(currentIndex)}</p>
            <a className={styles.bannerButton} href={ctaLinkAt(currentIndex)}>{ctaTextAt(currentIndex)}</a>
          </div>
        </div>

        {/* Next Banner */}
        <div className={`${styles.bannerItem} ${styles.next} ${isTransitioning ? styles.slideIn : ''}`}>
          <img src={imgAt(nextIndex)} alt="Special offers" className={styles.bannerImage} />
          <div className={styles.bannerOverlay}></div>
          <div className={styles.bannerContent}>
            <h2 className={styles.bannerTitle}>{titleAt(nextIndex)}</h2>
            <p className={styles.bannerText}>{subtitleAt(nextIndex)}</p>
            <a className={styles.bannerButton} href={ctaLinkAt(nextIndex)}>{ctaTextAt(nextIndex)}</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;