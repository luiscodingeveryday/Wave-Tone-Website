'use client';

import styles from './About.module.css';
import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { IMAGES, ImageKey } from '@/lib/assets/images/images';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageKey: ImageKey;
}

interface AboutProps {
  title: string;
  team: TeamMember[];
}

export default function About({ title, team }: AboutProps) {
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

  const cardVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.4,
        delay: shouldReduceMotion ? 0 : i * 0.1
      }
    })
  };

  return (
    <section className={styles.about} id="nosotros" ref={ref}>
      <div className="container">
        <motion.h2 
          className={styles.title}
          variants={titleVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {title}
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {team.map((member, index) => (
            <motion.div 
              key={index} 
              className={styles.memberCard}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              custom={index}
              whileHover={shouldReduceMotion || isMobile ? {} : { 
                y: -5,
                transition: { duration: 0.2 }
              }}
            >
              <motion.div 
                className={styles.memberAvatar}
                whileHover={shouldReduceMotion || isMobile ? {} : { 
                  scale: 1.02,
                  transition: { duration: 0.2 }
                }}
              >
                <Image
                  src={IMAGES[member.imageKey]}
                  alt={`${member.name} - ${member.role}`}
                  width={128}
                  height={128}
                  className={styles.avatarImage}
                  style={{ 
                    objectPosition: member.imageKey === 'ceo-1' ? 'center 60%' : 'center 5%'
                  }}
                  sizes="(max-width: 768px) 100px, 128px"
                />
              </motion.div>
              <div className={styles.memberInfo}>
                <h3 className={styles.memberName}>{member.name}</h3>
                <p className={styles.memberRole}>{member.role}</p>
                <p className={styles.memberBio}>{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}