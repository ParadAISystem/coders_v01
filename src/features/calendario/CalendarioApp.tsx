import { useState } from 'react';
import { type Event } from './types';
import { useCalendar } from './hooks/useCalendar';
import { CalendarView } from './components/CalendarView';
import { EventCard } from './components/EventCard';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';

export interface CalendarioAppProps {
  events: Event[];
}

export default function CalendarioApp({ events }: CalendarioAppProps) {
  const {
    filteredEvents,
    upcomingEvents,
    pastEvents,
    view,
    setView,
    upcomingCount,
    pastCount
  } = useCalendar(events);

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedDateEvents, setSelectedDateEvents] = useState<Event[]>([]);
  const [showDateModal, setShowDateModal] = useState(false);

  const handleDateClick = (date: Date, dayEvents: Event[]) => {
    setSelectedDate(date);
    setSelectedDateEvents(dayEvents);
    setShowDateModal(true);
  };

  const handleEventClick = (event: Event) => {
    window.location.href = `/calendario/${event.id}`;
  };

  return (
    <div className="space-y-8">
      {/* Toggle de vista */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-black text-[var(--color-text-primary)]">
            {view === 'calendar' ? 'Calendario' : 'Lista de Eventos'}
          </h2>
          <div className="text-sm text-[var(--color-text-secondary)]">
            {upcomingCount} próximos · {pastCount} pasados
          </div>
        </div>

        <div className="flex items-center gap-2 bg-[var(--color-base-100)] rounded-lg p-1">
          <button
            onClick={() => setView('calendar')}
            className={`px-4 py-2 rounded-md transition-all ${
              view === 'calendar'
                ? 'bg-[var(--color-primary)] text-white'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </button>
          <button
            onClick={() => setView('list')}
            className={`px-4 py-2 rounded-md transition-all ${
              view === 'list'
                ? 'bg-[var(--color-primary)] text-white'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Vista de calendario */}
      {view === 'calendar' && (
        <CalendarView
          events={filteredEvents}
          onDateClick={handleDateClick}
          onEventClick={handleEventClick}
        />
      )}

      {/* Vista de lista */}
      {view === 'list' && (
        <div className="space-y-8">
          {/* Próximos eventos */}
          {upcomingEvents.length > 0 && (
            <section>
              <h3 className="text-xl font-black text-[var(--color-text-primary)] mb-4">
                Próximos Eventos ({upcomingCount})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onClick={() => handleEventClick(event)}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Eventos pasados */}
          {pastEvents.length > 0 && (
            <section>
              <h3 className="text-xl font-black text-[var(--color-text-primary)] mb-4">
                Eventos Pasados ({pastCount})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pastEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onClick={() => handleEventClick(event)}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Empty state */}
          {filteredEvents.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 px-4">
              <svg 
                className="w-24 h-24 text-[var(--color-text-secondary)] mb-4 opacity-50" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" 
                />
              </svg>
              <h3 className="text-xl font-black text-[var(--color-text-primary)] mb-2">
                No hay eventos disponibles
              </h3>
              <p className="text-[var(--color-text-secondary)] text-center max-w-md">
                Parece que no hay eventos programados en este momento.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Modal de eventos del día */}
      <Modal
        isOpen={showDateModal}
        onClose={() => setShowDateModal(false)}
        title={selectedDate ? `Eventos del ${selectedDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}` : ''}
      >
        <div className="space-y-4">
          {selectedDateEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => {
                setShowDateModal(false);
                handleEventClick(event);
              }}
              className="cursor-pointer"
            >
              <EventCard event={event} compact />
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
