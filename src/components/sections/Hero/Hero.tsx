// src/components/sections/Hero/Hero.tsx
'use client';

import styles from './Hero.module.css';
import Button from '@/components/common/Button/Button';
import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { VIDEOS } from '@/lib/assets/videos/videos';
import { IMAGES } from '@/lib/assets/images/images';

interface HeroProps {
  title: string;
  subtitle: string;
  primaryCTA: string;
  secondaryCTA: string;
}

export default function Hero({ title, subtitle, primaryCTA, secondaryCTA }: HeroProps) {
  const [isMobile, setIsMobile] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        staggerChildren: shouldReduceMotion ? 0 : 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: shouldReduceMotion ? 0 : 15, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: shouldReduceMotion ? 0 : 0.4 }
    }
  };

  return (
    <section className={styles.hero}>
      <video
        src={VIDEOS.headphones}
        autoPlay
        muted
        loop
        playsInline
        className={styles.videoBackground}
      >
        {/* Fallback */}
        Your browser doesn't support videos.
      </video>
      <div className="container">
        <motion.div 
          className={styles.content}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            className={styles.title}
            variants={itemVariants}
          >
            {title}
          </motion.h1>
          <motion.p 
            className={styles.subtitle}
            variants={itemVariants}
          >
            {subtitle}
          </motion.p>
          <motion.div 
            className={styles.ctaContainer}
            variants={itemVariants}
          >
            <Button size="lg">{primaryCTA}</Button>
            <Button variant="outline" size="lg">{secondaryCTA}</Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
