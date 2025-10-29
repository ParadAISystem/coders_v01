/**
 * Versión simplificada para móviles (CSS-only, sin JS overhead)
 */
export function InteractiveBackgroundMobile() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Gradiente estático (0 JS overhead) */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-base-200)] via-[var(--color-base-200)] to-[var(--color-base-100)]" />
      
      {/* UN SOLO orbe con blur reducido */}
      <div 
        className="absolute w-[300px] h-[300px] rounded-full opacity-15 animate-float-subtle"
        style={{
          background: 'radial-gradient(circle, rgba(155, 35, 234, 0.3) 0%, transparent 70%)',
          filter: 'blur(40px)',
          top: '20%',
          left: '10%',
        }}
      />

      {/* Efecto de viñeta en los bordes */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-[var(--color-base-200)] opacity-60" />
    </div>
  );
}
