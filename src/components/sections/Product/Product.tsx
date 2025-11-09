"use client";

import styles from "./Product.module.css";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import { IMAGES, ImageKey } from "@/lib/assets/images/images";

interface PortfolioProps {
  title: string;
}

export default function Portfolio({ title }: PortfolioProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [selectedColor, setSelectedColor] = useState(0);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const colorOptions = [
    {
      name: "Pure White",
      value: "#ffffff",
      imageKey: "headphones" as ImageKey,
    },
    {
      name: "Intense Orange",
      value: "#ff4d00",
      imageKey: "headphones-orange" as ImageKey,
    },
    {
      name: "Modern Pink",
      value: "#ff2e74",
      imageKey: "headphones-pink" as ImageKey,
    },
    {
      name: "Electric Green",
      value: "#80ff2b",
      imageKey: "headphones-green" as ImageKey,
    },
  ];

  const features = [
    {
      title: "Professional Audio",
      description: "Exceptional sound quality",
    },
    {
      title: "Active Cancellation", 
      description: "Focus on your music",
    },
    {
      title: "30h Battery Life",
      description: "All day use",
    },
  ];

  const getTextColor = () => {
    if (selectedColor === 0) return '#000000';
    return colorOptions[selectedColor].value;
  };

  return (
    <section className={styles.portfolio} id="portfolio">
      <div className="container">
        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          {title}
        </motion.h2>

        <div className={styles.carouselContainer}>
          <div className={styles.rowCarousel}>
            {/* MAIN PRODUCT CARD */}
            <motion.div
              className={styles.productCard}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
            >
              {/* CARD HEADER */}
              <div className={styles.cardHeader}>
                <div className={styles.eyebrowContainer}>
                  <div 
                    className={styles.eyebrow}
                    style={{ color: getTextColor() }}
                  >
                    Wave Pro
                  </div>
                  <p className={styles.productPrice}>
                    <span className={styles.price}>299,95 €</span>
                  </p>
                </div>
              </div>

              {/* PRODUCT IMAGE */}
              <motion.div
                className={styles.imageContainer}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                key={selectedColor}
              >
                <div className={styles.imageWrapper}>
                  <Image
                    src={IMAGES[colorOptions[selectedColor].imageKey]}
                    alt={`Wave Pro - Premium Headphones in ${colorOptions[selectedColor].name}`}
                    fill
                    className={styles.productImage}
                    sizes="(max-width: 768px) 90vw, 35vw"
                    priority
                  />
                </div>
              </motion.div>

              {/* CARD FOOTER */}
              <div className={styles.cardFooter}>
                <div className={styles.colorSection}>
                  <span className={styles.colorLabel}>Available colors</span>
                  <div className={styles.colorSelector}>
                    {colorOptions.map((color, index) => (
                      <button
                        key={color.name}
                        className={`${styles.colorOption} ${
                          selectedColor === index
                            ? styles.colorOptionActive
                            : ""
                        }`}
                        style={{ backgroundColor: color.value }}
                        onClick={() => setSelectedColor(index)}
                        aria-label={`Select color ${color.name}`}
                      >
                        <span className={styles.visuallyHidden}>
                          {color.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className={styles.actionButtons}>
                  <button 
                    className={styles.primaryButton}
                    style={{
                      backgroundColor: colorOptions[selectedColor].value,
                      color: selectedColor === 0 ? '#000000' : '#ffffff', // Solo el botón usa blanco/negro
                      boxShadow: selectedColor === 0 ? 'var(--shadow-md)' : 'none'
                    }}
                  >
                    Buy now
                  </button>
                </div>
              </div>
            </motion.div>

            {/* FEATURES SIDEBAR */}
            <motion.div
              className={styles.featuresSidebar}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className={styles.featuresContainer}>
                <h4 className={styles.featuresTitle}>
                  Main features
                </h4>
                <div className={styles.featuresGrid}>
                  {features.map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      className={styles.featureItem}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    >
                      <div className={styles.featureContent}>
                        <h5 className={styles.featureName}>{feature.title}</h5>
                        <p className={styles.featureDescription}>
                          {feature.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  className={styles.ctaContainer}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <h4 className={styles.ctaTitle}>Ready to start</h4>
                  <p className={styles.ctaDescription}>
                    Discover the ultimate audio experience
                  </p>
                  <button className={styles.ctaButton}>View details</button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}