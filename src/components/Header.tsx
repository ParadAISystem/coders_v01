import { useState, useEffect } from 'react';
import { Button } from './ui/Button';
import { useAuth } from '../features/auth/hooks/useAuth';
import { throttle } from '../lib/performance';

export interface HeaderProps {
  logoSrc?: string;
}

export function Header({ logoSrc = '/logo_cod.png' }: HeaderProps) {
  const { user } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    // Throttle a 100ms (máximo 10 updates/segundo)
    const handleScroll = throttle(() => {
      setIsScrolled(window.scrollY > 50);
    }, 100);
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  const navItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Recursos', href: '/recursos' },
    { label: 'Calendario', href: '/calendario' },
    { label: 'Repositorios', href: '/repositorios' },
    { label: 'Comunidad', href: '/comunidad' },
  ];
  
  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6">
      <header className={`header-container relative ${isScrolled ? 'scrolled' : ''}`}>
        {/* Borde con gradiente para profundidad */}
        <div 
          className="absolute inset-0 rounded-[inherit] pointer-events-none transition-opacity duration-300"
          style={{
            background: 'linear-gradient(135deg, rgba(155, 35, 234, 0.15) 0%, rgba(251, 61, 255, 0.15) 50%, rgba(255, 33, 100, 0.15) 100%)',
            padding: '1px',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            opacity: isScrolled ? 1 : 0.7,
          }}
        />
        
        {/* Sombras profundas en capas */}
        <div 
          className="absolute inset-0 -z-10 rounded-[inherit] pointer-events-none transition-shadow duration-300"
          style={{
            boxShadow: isScrolled 
              ? '0 8px 32px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(155, 35, 234, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
              : '0 4px 24px rgba(0, 0, 0, 0.3), 0 2px 12px rgba(155, 35, 234, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.03)',
          }}
        />
        
        <div className="max-w-7xl mx-auto h-full flex items-center justify-between relative z-10">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 md:gap-3 z-10 header-logo">
            <img
              src={logoSrc}
              alt="Coders & Co."
              className="header-logo-img"
            />
            <span className="hidden sm:block font-black bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-secondary)] to-[var(--color-accent)] bg-clip-text text-transparent header-logo-text">
              Coders & Co.
            </span>
          </a>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[var(--color-text-primary)] hover:text-[var(--color-primary)] font-medium relative group nav-link"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </nav>
          
          {/* Auth Buttons - Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <a href="/profile">
                <Button variant="primary" size="sm">
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Mi Perfil
                  </span>
                </Button>
              </a>
            ) : (
              <>
                <a href="/login">
                  <Button variant="ghost" size="sm">
                    Iniciar Sesión
                  </Button>
                </a>
                <a href="/register">
                  <Button variant="primary" size="sm">
                    Registrarse
                  </Button>
                </a>
              </>
            )}
          </div>
          
          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-[var(--color-text-primary)] p-2 rounded-full hover:bg-[var(--color-base-200)] transition-colors mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </header>
      
      {/* Mobile Menu */}
      <div
        className="lg:hidden overflow-hidden transition-all duration-300 ease-in-out"
        style={{
          height: isMobileMenuOpen ? 'auto' : '0',
          opacity: isMobileMenuOpen ? 1 : 0,
          maxHeight: isMobileMenuOpen ? '500px' : '0',
        }}
      >
        <div 
          className="mt-2 mx-0 bg-[var(--color-base-100)]/40 backdrop-blur-2xl rounded-[40px] relative"
          style={{
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(155, 35, 234, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
          }}
        >
          {/* Borde con gradiente */}
          <div 
            className="absolute inset-0 rounded-[40px]"
            style={{
              background: 'linear-gradient(135deg, rgba(155, 35, 234, 0.15) 0%, rgba(251, 61, 255, 0.15) 50%, rgba(255, 33, 100, 0.15) 100%)',
              padding: '1px',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />
          <nav className="flex flex-col gap-2 p-6 relative z-10">
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[var(--color-text-primary)] hover:text-[var(--color-primary)] transition-colors font-medium py-3 px-4 rounded-full hover:bg-[var(--color-base-100)]/50 mobile-nav-item"
                style={{
                  animation: isMobileMenuOpen ? `slideIn 0.3s ease-out ${index * 0.1}s both` : 'none',
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 pt-4 mt-2 border-t border-[var(--color-base-100)]/30">
              {user ? (
                <a href="/profile">
                  <Button variant="primary" size="md" className="w-full">
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      Mi Perfil
                    </span>
                  </Button>
                </a>
              ) : (
                <>
                  <a href="/login">
                    <Button variant="ghost" size="md" className="w-full">
                      Iniciar Sesión
                    </Button>
                  </a>
                  <a href="/register">
                    <Button variant="primary" size="md" className="w-full">
                      Registrarse
                    </Button>
                  </a>
                </>
              )}
            </div>
          </nav>
        </div>
      </div>
      
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .nav-link {
          transition: color 0.2s ease-out, transform 0.2s ease-out;
        }
        
        .nav-link:hover {
          transform: translateY(-2px);
        }
        
        .nav-link:active {
          transform: scale(0.95);
        }
        
        .mobile-menu-btn:active {
          transform: scale(0.9);
        }
        
        .header-container {
          transform: translateZ(0);
          backface-visibility: hidden;
          -webkit-font-smoothing: antialiased;
        }
      `}</style>
    </div>
  );
}
