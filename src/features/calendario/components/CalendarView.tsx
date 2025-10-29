import { useState, useMemo } from 'react';
import { type Event, type CalendarDay, MONTHS, DAYS_OF_WEEK } from '../types';
import { Button } from '../../../components/ui/Button';

export interface CalendarViewProps {
  events: Event[];
  onDateClick?: (date: Date, events: Event[]) => void;
  onEventClick?: (event: Event) => void;
}

const EVENT_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  workshop: { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/50' },
  hackathon: { bg: 'bg-purple-500/20', text: 'text-purple-400', border: 'border-purple-500/50' },
  meetup: { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/50' },
  conference: { bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/50' },
  webinar: { bg: 'bg-cyan-500/20', text: 'text-cyan-400', border: 'border-cyan-500/50' },
  networking: { bg: 'bg-pink-500/20', text: 'text-pink-400', border: 'border-pink-500/50' },
  charla: { bg: 'bg-yellow-500/20', text: 'text-yellow-400', border: 'border-yellow-500/50' },
  otro: { bg: 'bg-gray-500/20', text: 'text-gray-400', border: 'border-gray-500/50' }
};

export function CalendarView({ events, onDateClick, onEventClick }: CalendarViewProps) {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  // Generar días del mes con sus eventos
  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days: CalendarDay[] = [];
    
    // Días del mes anterior
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const date = new Date(year, month - 1, prevMonthLastDay - i);
      days.push({
        date,
        day: prevMonthLastDay - i,
        isCurrentMonth: false,
        isToday: false,
        events: []
      });
    }
    
    // Días del mes actual
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      const dateStr = date.toISOString().split('T')[0];
      const dayEvents = events.filter(event => event.date === dateStr);
      
      days.push({
        date,
        day: i,
        isCurrentMonth: true,
        isToday: date.toDateString() === today.toDateString(),
        events: dayEvents
      });
    }
    
    // Días del mes siguiente
    const remainingDays = 42 - days.length; // 6 semanas * 7 días
    for (let i = 1; i <= remainingDays; i++) {
      const date = new Date(year, month + 1, i);
      days.push({
        date,
        day: i,
        isCurrentMonth: false,
        isToday: false,
        events: []
      });
    }
    
    return days;
  }, [currentDate, events, today]);

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1));
  };

  return (
    <div className="bg-[var(--color-base-100)] rounded-xl p-4 md:p-6">
      {/* Header del calendario */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-black text-[var(--color-text-primary)]">
          {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h2>
        
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={goToToday}
            className="hidden sm:block"
          >
            Hoy
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={goToPreviousMonth}
            aria-label="Mes anterior"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={goToNextMonth}
            aria-label="Mes siguiente"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Button>
        </div>
      </div>

      {/* Días de la semana */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {DAYS_OF_WEEK.map((day) => (
          <div 
            key={day}
            className="text-center text-xs font-bold text-[var(--color-text-secondary)] uppercase py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Grid de días - Versión cuadrada tradicional */}
      <div className="grid grid-cols-7 gap-px bg-[var(--color-base-200)] rounded-lg overflow-hidden">
        {calendarDays.map((calendarDay, index) => {
          const hasEvents = calendarDay.events.length > 0;
          const isHovered = hoveredDay === index;
          const isCurrentMonth = calendarDay.isCurrentMonth;
          const isToday = calendarDay.isToday;
          
          return (
            <div
              key={index}
              onMouseEnter={() => setHoveredDay(index)}
              onMouseLeave={() => setHoveredDay(null)}
              onClick={() => {
                if (isCurrentMonth) {
                  onDateClick?.(calendarDay.date, calendarDay.events);
                }
              }}
              className={`
                relative bg-[var(--color-base-100)] transition-all
                min-h-[120px] sm:min-h-[140px] md:min-h-[160px] lg:min-h-[180px] xl:min-h-[200px]
                ${isCurrentMonth 
                  ? 'cursor-pointer hover:bg-[var(--color-base-200)]' 
                  : 'opacity-40 cursor-default'
                }
                ${isToday 
                  ? 'ring-2 ring-inset ring-[var(--color-primary)]' 
                  : ''
                }
                ${isHovered && hasEvents && isCurrentMonth
                  ? 'bg-[var(--color-base-200)] z-10'
                  : ''
                }
              `}
            >
              {/* Número del día */}
              <div className="flex items-center justify-between p-2">
                <span className={`
                  text-sm font-bold
                  ${isToday 
                    ? 'bg-[var(--color-primary)] text-white rounded-full w-8 h-8 flex items-center justify-center' 
                    : isCurrentMonth 
                      ? 'text-[var(--color-text-primary)]' 
                      : 'text-[var(--color-text-secondary)]'
                  }
                `}>
                  {calendarDay.day}
                </span>
                
                {hasEvents && isCurrentMonth && (
                  <span className="text-xs text-[var(--color-primary)] font-bold bg-[var(--color-primary)]/10 px-2 py-0.5 rounded-full">
                    {calendarDay.events.length}
                  </span>
                )}
              </div>

              {/* Eventos - Versión extendida */}
              {hasEvents && isCurrentMonth && (
                <div className="px-2 pb-2 space-y-1">
                  {calendarDay.events.slice(0, 3).map((event) => {
                    const colors = EVENT_COLORS[event.type] || EVENT_COLORS.otro;
                    return (
                      <button
                        key={event.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          onEventClick?.(event);
                        }}
                        className={`
                          w-full text-left px-2 py-1 rounded text-xs
                          ${colors.bg} ${colors.text} border ${colors.border}
                          hover:brightness-110 transition-all
                          border-l-2 border-l-[var(--color-primary)]
                        `}
                        title={`${event.title} - ${event.start_time}`}
                      >
                        <div className="font-medium truncate">{event.title}</div>
                        <div className="text-xs opacity-75">{event.start_time}</div>
                      </button>
                    );
                  })}
                  
                  {/* Indicador de más eventos */}
                  {calendarDay.events.length > 3 && (
                    <div className="text-center text-xs text-[var(--color-text-secondary)] font-medium">
                      +{calendarDay.events.length - 3} más
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Leyenda mejorada */}
      <div className="mt-6 pt-4 border-t border-[var(--color-base-200)]">
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 text-xs">
          {/* Indicador de Hoy */}
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded ring-2 ring-[var(--color-primary)]"></div>
            <span className="text-[var(--color-text-secondary)] font-medium">Hoy</span>
          </div>
          
          {/* Separador */}
          <div className="h-4 w-px bg-[var(--color-base-200)] hidden sm:block"></div>
          
          {/* Tipos de eventos */}
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-blue-500/40"></div>
            <span className="text-[var(--color-text-secondary)]">Workshop</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-purple-500/40"></div>
            <span className="text-[var(--color-text-secondary)]">Hackathon</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-green-500/40"></div>
            <span className="text-[var(--color-text-secondary)]">Meetup</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-cyan-500/40"></div>
            <span className="text-[var(--color-text-secondary)]">Webinar</span>
          </div>
        </div>
        
        {/* Tip de interacción */}
        <div className="mt-3 text-center text-xs text-[var(--color-text-secondary)] opacity-70">
          <span className="hidden md:inline">Haz hover sobre un día para ver detalles • </span>
          Click en un evento para ver más información
        </div>
      </div>
    </div>
  );
}
