import { useState } from 'react';
import { type Event } from '../types';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Modal } from '../../../components/ui/Modal';

export interface EventDetailProps {
  event: Event;
  onRegister?: (eventId: string) => void;
  onUnregister?: (eventId: string) => void;
}

export function EventDetail({ event, onRegister, onUnregister }: EventDetailProps) {
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);

  const isFull = event.is_full || (event.max_attendees && event.current_attendees && event.current_attendees >= event.max_attendees);
  const canRegister = event.status === 'upcoming' && !event.is_registered && !isFull;
  const canUnregister = event.status === 'upcoming' && event.is_registered;

  const handleRegister = async () => {
    setIsRegistering(true);
    try {
      await onRegister?.(event.id);
      setShowRegisterModal(false);
    } finally {
      setIsRegistering(false);
    }
  };

  const handleUnregister = async () => {
    if (confirm('¿Estás seguro de que quieres cancelar tu registro?')) {
      setIsRegistering(true);
      try {
        await onUnregister?.(event.id);
      } finally {
        setIsRegistering(false);
      }
    }
  };

  return (
    <>
      <div className="space-y-6">
        {/* Organizador */}
        <div className="flex items-center gap-4 p-4 bg-[var(--color-base-100)] rounded-xl">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center text-white font-bold text-lg overflow-hidden">
            {event.organizer_avatar ? (
              <img src={event.organizer_avatar} alt={event.organizer} className="w-full h-full object-cover" />
            ) : (
              event.organizer.charAt(0).toUpperCase()
            )}
          </div>
          <div>
            <p className="text-sm text-[var(--color-text-secondary)]">Organizado por</p>
            <p className="font-bold text-[var(--color-text-primary)]">{event.organizer}</p>
          </div>
        </div>

        {/* Detalles */}
        <div className="space-y-4">
          <h3 className="text-lg font-black text-[var(--color-text-primary)]">
            Detalles del Evento
          </h3>

          <div className="space-y-3">
            {/* Fecha y hora */}
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 mt-0.5 text-[var(--color-primary)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <div>
                <p className="font-medium text-[var(--color-text-primary)]">
                  {new Date(event.date).toLocaleDateString('es-ES', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {event.start_time} - {event.end_time}
                </p>
              </div>
            </div>

            {/* Ubicación */}
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 mt-0.5 text-[var(--color-primary)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <div>
                <p className="font-medium text-[var(--color-text-primary)]">
                  {event.location_type === 'online' ? 'Evento en línea' : event.location}
                </p>
                <Badge variant="secondary" size="sm" className="mt-1">
                  {event.location_type}
                </Badge>
              </div>
            </div>

            {/* Asistentes */}
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 mt-0.5 text-[var(--color-primary)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <div>
                <p className="font-medium text-[var(--color-text-primary)]">
                  {event.current_attendees || 0} asistentes registrados
                </p>
                {event.max_attendees && (
                  <div className="mt-2">
                    <div className="w-full bg-[var(--color-base-200)] rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] h-2 rounded-full transition-all"
                        style={{ width: `${Math.min((event.current_attendees || 0) / event.max_attendees * 100, 100)}%` }}
                      />
                    </div>
                    <p className="text-xs text-[var(--color-text-secondary)] mt-1">
                      {event.max_attendees - (event.current_attendees || 0)} cupos disponibles
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Nivel */}
            {event.difficulty && (
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 mt-0.5 text-[var(--color-primary)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <div>
                  <p className="font-medium text-[var(--color-text-primary)]">Nivel</p>
                  <Badge variant="accent" size="sm" className="mt-1">
                    {event.difficulty}
                  </Badge>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tags */}
        {event.tags.length > 0 && (
          <div>
            <h3 className="text-lg font-black text-[var(--color-text-primary)] mb-3">
              Temas
            </h3>
            <div className="flex flex-wrap gap-2">
              {event.tags.map((tag) => (
                <span 
                  key={tag}
                  className="text-sm px-3 py-1.5 rounded-full bg-[var(--color-base-200)] text-[var(--color-text-secondary)]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Acciones */}
        <div className="flex flex-col gap-3">
          {canRegister && (
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => setShowRegisterModal(true)}
            >
              <span className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Registrarme
              </span>
            </Button>
          )}

          {canUnregister && (
            <Button
              variant="outline"
              size="lg"
              className="w-full"
              onClick={handleUnregister}
              disabled={isRegistering}
            >
              Cancelar Registro
            </Button>
          )}

          {isFull && !event.is_registered && (
            <div className="bg-[var(--color-accent)]/10 border border-[var(--color-accent)] rounded-lg p-4 text-center">
              <p className="text-[var(--color-accent)] font-medium">
                ⚠️ Este evento ha alcanzado su capacidad máxima
              </p>
            </div>
          )}

          {event.is_registered && (
            <div className="bg-[var(--color-primary)]/10 border border-[var(--color-primary)] rounded-lg p-4 text-center">
              <p className="text-[var(--color-primary)] font-medium">
                ✓ Ya estás registrado en este evento
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modal de confirmación de registro */}
      <Modal
        isOpen={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
        title="Confirmar Registro"
      >
        <div className="space-y-4">
          <p className="text-[var(--color-text-secondary)]">
            ¿Estás seguro de que quieres registrarte en <strong className="text-[var(--color-text-primary)]">{event.title}</strong>?
          </p>
          
          <div className="flex gap-3">
            <Button
              variant="ghost"
              className="flex-1"
              onClick={() => setShowRegisterModal(false)}
              disabled={isRegistering}
            >
              Cancelar
            </Button>
            <Button
              variant="primary"
              className="flex-1"
              onClick={handleRegister}
              disabled={isRegistering}
            >
              {isRegistering ? 'Registrando...' : 'Confirmar'}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
