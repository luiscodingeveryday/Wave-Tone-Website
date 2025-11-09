// src/components/sections/Pricing/Pricing.tsx
'use client';

import styles from './Pricing.module.css';
import Button from '@/components/common/Button/Button';
import { motion, useReducedMotion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

interface Plan {
  name: string;
  basePrice: string;
  description: string;
  features: string[];
  note?: string;
}

interface PricingProps {
  title: string;
  plans: Plan[];
}

export default function Pricing({ title, plans }: PricingProps) {
  const ref = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const titleVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.4 }
    }
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: shouldReduceMotion ? 0 : 0.4,
        delay: shouldReduceMotion ? 0 : 0.1
      }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.5,
        ease: ([0.22, 1, 0.36, 1] as any)
      }
    }
  };

  return (
    <section className={styles.pricing} id="precios" ref={ref}>
      <div className="container">
        <motion.h2 
          className={styles.title}
          variants={titleVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {title}
        </motion.h2>
        <motion.p 
          className={styles.subtitle}
          variants={subtitleVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Best prices for premium audio services
        </motion.p>
        
        {plans.map((plan, index) => (
          <motion.div 
            key={index}
            className={styles.planCard}
            variants={cardVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{
              delay: shouldReduceMotion ? 0 : 0.15 + index * 0.1
            }}
            whileHover={shouldReduceMotion || isMobile ? {} : { 
              y: -3,
              transition: { duration: 0.2 }
            }}
          >
            <div className={styles.planHeader}>
              <h3 className={styles.planName}>{plan.name}</h3>
              <div className={styles.planPrice}>
                <span className={styles.priceFrom}>From</span>
                <motion.span 
                  className={styles.priceAmount}
                  initial={{ scale: shouldReduceMotion ? 1 : 0.9, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : { scale: shouldReduceMotion ? 1 : 0.9, opacity: 0 }}
                  transition={{ 
                    delay: shouldReduceMotion ? 0 : 0.3 + index * 0.1,
                    type: shouldReduceMotion ? "tween" : "spring",
                    stiffness: 100
                  }}
                  whileHover={shouldReduceMotion || isMobile ? {} : { 
                    scale: 1.05,
                    transition: { duration: 0.15 }
                  }}
                >
                  {plan.basePrice}
                </motion.span>
              </div>
              <p className={styles.planDescription}>{plan.description}</p>
            </div>
            
            <ul className={styles.planFeatures}>
              {plan.features.map((feature, idx) => (
                <motion.li 
                  key={idx} 
                  className={styles.featureItem}
                  initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -15 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: shouldReduceMotion ? 0 : -15 }}
                  transition={{ 
                    delay: shouldReduceMotion ? 0 : 0.08 * idx + 0.2 + index * 0.1,
                    duration: shouldReduceMotion ? 0 : 0.3
                  }}
                  whileHover={shouldReduceMotion || isMobile ? {} : { 
                    x: 3,
                    transition: { duration: 0.15 }
                  }}
                >
                  <motion.span 
                    className={styles.featureIcon}
                    whileHover={shouldReduceMotion || isMobile ? {} : { 
                      scale: 1.1,
                      transition: { duration: 0.15 }
                    }}
                  >
                    ✓
                  </motion.span>
                  <span>{feature}</span>
                </motion.li>
              ))}
            </ul>
            
            {plan.note && (
              <motion.p 
                className={styles.planNote}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: shouldReduceMotion ? 0 : 0.5 + index * 0.1 }}
              >
                {plan.note}
              </motion.p>
            )}
            
            <div className={styles.planFooter}>
              <Button 
                size="lg"
                className={styles.planButton}
              >
                Get a quote
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
