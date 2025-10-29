import { Button } from './ui/Button';

/**
 * Versión estática del Hero para móviles (sin animaciones pesadas)
 */
export function HeroMobile() {
  return (
    <section className="relative pt-4 pb-16 md:pt-8 md:pb-20 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 animate-fade-in">
        {/* Grid de dos columnas */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Columna Izquierda - Título y Descripción */}
          <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
            {/* Badge superior */}
            <div className="mb-4">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-base-100)]/60 backdrop-blur-sm border border-[var(--color-primary)]/20 text-sm font-medium text-[var(--color-text-secondary)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-primary)] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-primary)]"></span>
                </span>
                Más de 500+ desarrolladores activos
              </span>
            </div>

            {/* Título principal con efectos */}
            <div className="relative mb-4 w-full">
              {/* Glow effect detrás del texto */}
              <div className="absolute inset-0 blur-3xl opacity-30 bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-secondary)] to-[var(--color-accent)]" />
              
              <h1 className="relative text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                <span className="inline-block bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-secondary)] to-[var(--color-accent)] bg-clip-text text-transparent">
                  Bienvenido a
                </span>
                <br />
                <span className="inline-block bg-gradient-to-r from-[var(--color-secondary)] via-[var(--color-accent)] to-[var(--color-primary)] bg-clip-text text-transparent animate-gradient">
                  Coders & Co.
                </span>
              </h1>
            </div>

            {/* Descripción */}
            <p className="text-base sm:text-lg md:text-xl text-[var(--color-text-secondary)] mb-6 leading-relaxed max-w-xl">
              Una comunidad de desarrolladores apasionados por la tecnología y el{' '}
              <span className="text-[var(--color-primary)] font-semibold">aprendizaje continuo</span>.
            </p>
          </div>

          {/* Columna Derecha - Estadísticas y Botones */}
          <div className="flex flex-col gap-6">
            
            {/* Tarjeta de Estadísticas */}
            <div className="relative group">
              {/* Borde con gradiente */}
              <div 
                className="absolute inset-0 rounded-3xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'linear-gradient(135deg, rgba(155, 35, 234, 0.2) 0%, rgba(251, 61, 255, 0.2) 50%, rgba(255, 33, 100, 0.2) 100%)',
                  padding: '1px',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />
              
              {/* Contenido de la tarjeta */}
              <div className="relative bg-[var(--color-base-100)]/60 backdrop-blur-xl rounded-3xl p-6 space-y-4">
                {/* Estadística: Miembros */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-3xl font-black text-[var(--color-text-primary)] mb-0.5">500+</div>
                    <div className="text-xs text-[var(--color-text-secondary)] font-medium">Miembros Activos</div>
                  </div>
                </div>

                {/* Estadística: Eventos */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[var(--color-secondary)] to-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-3xl font-black text-[var(--color-text-primary)] mb-0.5">50+</div>
                    <div className="text-xs text-[var(--color-text-secondary)] font-medium">Eventos Realizados</div>
                  </div>
                </div>

                {/* Estadística: Recursos */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-muted)] flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-3xl font-black text-[var(--color-text-primary)] mb-0.5">100+</div>
                    <div className="text-xs text-[var(--color-text-secondary)] font-medium">Recursos Compartidos</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Botones */}
            <div className="flex flex-col gap-3">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-secondary)] to-[var(--color-accent)] rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-500 animate-pulse"></div>
                <a href="/register" className="block w-full">
                  <Button variant="primary" size="lg" className="relative w-full">
                    <span className="flex items-center justify-center gap-2">
                      Únete Ahora
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </span>
                  </Button>
                </a>
              </div>

              <Button variant="outline" size="lg" className="group w-full">
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                  </svg>
                  Explorar Recursos
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
