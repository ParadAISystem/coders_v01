import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { useIsMobile, usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { isTouchDevice, throttle } from '../lib/performance';
import { InteractiveBackgroundMobile } from './InteractiveBackground.mobile';

export function InteractiveBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);
  const isMobile = useIsMobile();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isTouch = typeof window !== 'undefined' && isTouchDevice();

  // Springs para animaciones suaves del mouse
  const springConfig = { damping: 25, stiffness: 150 };
  const mouseX = useSpring(50, springConfig);
  const mouseY = useSpring(50, springConfig);

  useEffect(() => {
    // Solo registrar en dispositivos no-touch
    if (isTouch) return;
    
    // Throttle a 50ms (máximo 20 updates/segundo)
    const updateMousePosition = throttle((e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      
      setMousePosition({ x, y });
      mouseX.set(x);
      mouseY.set(y);
      setIsHovering(true);
    }, 50);

    const handleMouseLeave = () => {
      setIsHovering(false);
    };

    window.addEventListener('mousemove', updateMousePosition, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isTouch, mouseX, mouseY]);

  // Renderizar versión simplificada en móviles o si prefiere reducir movimiento
  if (isMobile || prefersReducedMotion) {
    return <InteractiveBackgroundMobile />;
  }

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Gradiente base animado */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-base-200)] via-[var(--color-base-200)] to-[var(--color-base-100)] opacity-100" />
      
      {/* Gradiente interactivo que sigue el mouse */}
      <motion.div
        className="absolute inset-0 opacity-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle 600px at ${mousePosition.x}% ${mousePosition.y}%, 
            rgba(155, 35, 234, 0.15) 0%, 
            rgba(251, 61, 255, 0.1) 25%, 
            rgba(255, 33, 100, 0.05) 50%, 
            transparent 100%)`,
          opacity: isHovering ? 1 : 0,
        }}
      />

      {/* Orbes decorativos flotantes */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full blur-[120px] opacity-20"
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background: 'radial-gradient(circle, rgba(155, 35, 234, 0.4) 0%, transparent 70%)',
          top: '10%',
          left: '10%',
        }}
      />

      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full blur-[100px] opacity-20"
        animate={{
          x: [0, -80, 0],
          y: [0, 100, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        style={{
          background: 'radial-gradient(circle, rgba(251, 61, 255, 0.3) 0%, transparent 70%)',
          top: '50%',
          right: '10%',
        }}
      />

      <motion.div
        className="absolute w-[350px] h-[350px] rounded-full blur-[90px] opacity-15"
        animate={{
          x: [0, 50, 0],
          y: [0, -80, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
        style={{
          background: 'radial-gradient(circle, rgba(255, 33, 100, 0.3) 0%, transparent 70%)',
          bottom: '10%',
          left: '30%',
        }}
      />

      {/* Malla de puntos sutil */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255, 255, 255, 0.8) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Efecto de viñeta en los bordes */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-[var(--color-base-200)] opacity-60" />
    </div>
  );
}
