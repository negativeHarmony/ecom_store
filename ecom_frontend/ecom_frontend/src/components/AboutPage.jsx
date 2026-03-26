import React from 'react';
import styles from './AboutPage.module.css';

const AboutPage = () => {
  return (
    <div className={styles.aboutPage}>
      <div className={styles.aboutHero}>
        <div className={styles.container}>
          <h1>Our Story</h1>
          <p>From humble beginnings to global marketplace</p>
        </div>
      </div>

      <div className={styles.aboutContent}>
        <section className={styles.missionSection}>
          <div className={styles.container}>
            <div className={styles.missionGrid}>
              <div className={styles.missionText}>
                <h2>Our Mission</h2>
                <p>To create the world's most customer-centric marketplace, where buyers and sellers can connect seamlessly. We strive to make commerce better for everyone, ensuring that customers find what they're looking for at great prices while helping businesses grow.</p>
                <p>Since our founding, we've been committed to innovation, customer satisfaction, and building a platform that serves millions of users worldwide.</p>
              </div>
              <div className={styles.missionImage}>
                <div className={styles.imagePlaceholder}>
                  <span>Our Team</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.statsSection}>
          <div className={styles.container}>
            <h2>By The Numbers</h2>
            <div className={styles.statsGrid}>
              <div className={styles.statItem}>
                <h3>10M+</h3>
                <p>Happy Customers</p>
              </div>
              <div className={styles.statItem}>
                <h3>2M+</h3>
                <p>Products Available</p>
              </div>
              <div className={styles.statItem}>
                <h3>100+</h3>
                <p>Countries Served</p>
              </div>
              <div className={styles.statItem}>
                <h3>15</h3>
                <p>Years of Excellence</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.valuesSection}>
          <div className={styles.container}>
            <h2>Our Values</h2>
            <div className={styles.valuesGrid}>
              <div className={styles.valueItem}>
                <div className={styles.valueIcon}>🚀</div>
                <h3>Innovation</h3>
                <p>We constantly evolve our platform to provide the best shopping experience with cutting-edge technology.</p>
              </div>
              <div className={styles.valueItem}>
                <div className={styles.valueIcon}>🤝</div>
                <h3>Trust</h3>
                <p>We build relationships based on transparency, security, and reliability for both buyers and sellers.</p>
              </div>
              <div className={styles.valueItem}>
                <div className={styles.valueIcon}>🌎</div>
                <h3>Global Reach</h3>
                <p>We connect people across borders, making international commerce accessible to everyone.</p>
              </div>
              <div className={styles.valueItem}>
                <div className={styles.valueIcon}>💡</div>
                <h3>Customer First</h3>
                <p>Every decision we make starts with what's best for our customers and community.</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.teamSection}>
          <div className={styles.container}>
            <h2>Leadership Team</h2>
            <div className={styles.teamGrid}>
              <div className={styles.teamMember}>
                <div className={styles.memberPhoto}>
                  <div className={styles.photoPlaceholder}></div>
                </div>
                <h3>Dilly and Luc</h3>
                <p>CEO & Founder</p>
              </div>
              <div className={styles.teamMember}>
                <div className={styles.memberPhoto}>
                  <div className={styles.photoPlaceholder}></div>
                </div>
                <h3>Luc</h3>
                <p>Chief Technology Officer</p>
              </div>
              <div className={styles.teamMember}>
                <div className={styles.memberPhoto}>
                  <div className={styles.photoPlaceholder}></div>
                </div>
                <h3>Dilly</h3>
                <p>Chief Marketing Officer</p>
              </div>
              <div className={styles.teamMember}>
                <div className={styles.memberPhoto}>
                  <div className={styles.photoPlaceholder}></div>
                </div>
                <h3>David Kim</h3>
                <p>Head of Operations</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div className={styles.container}>
            <h2>Join Our Growing Community</h2>
            <p>Shop millions of products or start selling today</p>
            <div className={styles.ctaButtons}>
              <button className={styles.btnPrimary}>Start Shopping</button>
              <button className={styles.btnSecondary}>Become a Seller</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;