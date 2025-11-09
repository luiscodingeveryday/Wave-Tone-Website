'use client';

import styles from './Header.module.css';
import Button from '@/components/common/Button/Button';
import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const menuRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        menuRef.current &&
        buttonRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  // Smooth scroll function
  const smoothScrollTo = (elementId: string) => {
    const element = document.getElementById(elementId);
    if (element) {
      const header = document.querySelector('header');
      const headerHeight = header ? header.offsetHeight : 80;
      const elementPosition = element.offsetTop - headerHeight;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
      
      // Close mobile menu after scroll
      if (isMobile) {
        setTimeout(() => setIsMenuOpen(false), 300);
      }
    }
  };

  // Navigation click handler
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    smoothScrollTo(sectionId);
  };

  const menuIconVariants = {
    closed: { rotate: 0, y: 0 },
    open: { rotate: 45, y: 0 }
  };

  const menuIconMiddleVariants = {
    closed: { opacity: 1, scaleX: 1 },
    open: { opacity: 0, scaleX: 0 }
  };

  const menuIconBottomVariants = {
    closed: { rotate: 0, y: 0 },
    open: { rotate: -45, y: -6 }
  };

  const mobileNavVariants = {
    closed: { 
      opacity: 0, 
      height: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.2 }
    },
    open: { 
      opacity: 1, 
      height: 'auto',
      transition: { duration: shouldReduceMotion ? 0 : 0.2 }
    }
  };

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.navContainer}>
          <div className={styles.logo}>
            <span className={styles.logoText}>Wave</span>
            <span className={styles.logoSubtext}>TONE</span>
          </div>
          
          {/* Desktop navigation - always visible */}
          <nav className={styles.navDesktop}>
            <a 
              href="#portfolio" 
              className={styles.navLink}
              onClick={(e) => handleNavClick(e, 'portfolio')}
            >
              Product
            </a>
            <a 
              href="#about" 
              className={styles.navLink}
              onClick={(e) => handleNavClick(e, 'about')}
            >
              About
            </a>
            <a 
              href="#pricing" 
              className={styles.navLink}
              onClick={(e) => handleNavClick(e, 'pricing')}
            >
              Pricing
            </a>
            <a 
              href="#faq" 
              className={styles.navLink}
              onClick={(e) => handleNavClick(e, 'faq')}
            >
              FAQ
            </a>
          </nav>
          
          {/* Action buttons for desktop */}
          <div className={styles.actions}>
            <Button variant="outline" size="sm">Contact</Button>
            <Button size="sm">Get Quote</Button>
          </div>
          
          {/* Mobile menu button with animation */}
          <motion.button 
            ref={buttonRef}
            className={styles.menuToggle}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
            transition={{ duration: 0.1 }}
          >
            <motion.span 
              className={styles.menuIcon}
              variants={menuIconVariants}
              animate={isMenuOpen ? 'open' : 'closed'}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            ></motion.span>
            <motion.span 
              className={styles.menuIcon}
              variants={menuIconMiddleVariants}
              animate={isMenuOpen ? 'open' : 'closed'}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            ></motion.span>
            <motion.span 
              className={styles.menuIcon}
              variants={menuIconBottomVariants}
              animate={isMenuOpen ? 'open' : 'closed'}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            ></motion.span>
          </motion.button>
          
          {/* Mobile navigation - only visible when menu is open */}
          <motion.nav 
            ref={menuRef}
            className={`${styles.navMobile} ${isMenuOpen ? styles.navOpen : ''}`}
            variants={mobileNavVariants}
            initial="closed"
            animate={isMenuOpen ? 'open' : 'closed'}
          >
            <a 
              href="#portfolio" 
              className={styles.navLink}
              onClick={(e) => handleNavClick(e, 'portfolio')}
            >
              Product
            </a>
            <a 
              href="#about" 
              className={styles.navLink}
              onClick={(e) => handleNavClick(e, 'about')}
            >
              About
            </a>
            <a 
              href="#pricing" 
              className={styles.navLink}
              onClick={(e) => handleNavClick(e, 'pricing')}
            >
              Pricing
            </a>
            <a 
              href="#faq" 
              className={styles.navLink}
              onClick={(e) => handleNavClick(e, 'faq')}
            >
              FAQ
            </a>
            
            {/* Action buttons in mobile version */}
            <div className={styles.mobileActions}>
              <Button variant="outline" size="sm">Contact</Button>
              <Button size="sm">Get Quote</Button>
            </div>
          </motion.nav>
        </div>
      </div>
    </header>
  );
}