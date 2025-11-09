// src/components/common/Footer/Footer.tsx
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className={styles.footerBrand}>
            <div className={styles.logo}>
              <span className={styles.logoText}>Wave tone</span>
              <span className={styles.logoSubtext}>headphones</span>
            </div>
            <p className={styles.brandDesc}>
              
            </p>
          </div>
          
          <div className={styles.footerLinks}>
            <h3 className={styles.linksTitle}>Cursos</h3>
            <ul className={styles.linksList}>
              <li><a href="#" className={styles.link}>JavaScript Moderno</a></li>
              <li><a href="#" className={styles.link}>React Avanzado</a></li>
              <li><a href="#" className={styles.link}>CSS Grid y Flexbox</a></li>
              <li><a href="#" className={styles.link}>Node.js</a></li>
            </ul>
          </div>
          
          <div className={styles.footerLinks}>
            <h3 className={styles.linksTitle}>Empresa</h3>
            <ul className={styles.linksList}>
              <li><a href="#" className={styles.link}>Sobre nosotros</a></li>
              <li><a href="#" className={styles.link}>Instructores</a></li>
              <li><a href="#" className={styles.link}>Blog</a></li>
              <li><a href="#" className={styles.link}>Contacto</a></li>
            </ul>
          </div>
          
          <div className={styles.footerLinks}>
            <h3 className={styles.linksTitle}>Legal</h3>
            <ul className={styles.linksList}>
              <li><a href="#" className={styles.link}>Términos de servicio</a></li>
              <li><a href="#" className={styles.link}>Política de privacidad</a></li>
              <li><a href="#" className={styles.link}>Cookies</a></li>
            </ul>
          </div>
        </div>
        
        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Luis Amézquita. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}