import { type Event } from '../types';
import { Card, CardHeader, CardTitle, CardDescription, Badge } from '../../../components/ui';
import { formatDate, formatTime } from '../../../lib/utils';

export interface EventCardProps {
  event: Event;
  onClick?: () => void;
  compact?: boolean;
}

export function EventCard({ event, onClick, compact = false }: EventCardProps) {
  const typeColors: Record<string, string> = {
    workshop: 'primary',
    hackathon: 'secondary',
    meetup: 'accent',
    conference: 'muted',
    webinar: 'primary',
    networking: 'secondary',
    charla: 'accent',
    otro: 'muted'
  };

  const locationColors: Record<string, string> = {
    presencial: 'primary',
    online: 'secondary',
    hibrido: 'accent'
  };

  const statusColors: Record<string, string> = {
    upcoming: 'primary',
    ongoing: 'secondary',
    completed: 'muted',
    cancelled: 'accent'
  };

  const eventDate = new Date(event.date);
  const isUpcoming = event.status === 'upcoming';
  const isFull = event.is_full || (event.max_attendees && event.current_attendees && event.current_attendees >= event.max_attendees);

  return (
    <Card 
      hover={isUpcoming}
      variant="default" 
      className={`cursor-pointer h-full flex flex-col ${!isUpcoming ? 'opacity-60' : ''}`}
      onClick={onClick}
    >
      {event.thumbnail_url && !compact && (
        <div className="relative w-full h-48 overflow-hidden rounded-t-xl mb-4">
          <img 
            src={event.thumbnail_url} 
            alt={event.title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
          {isFull && (
            <div className="absolute top-3 right-3 bg-[var(--color-accent)] text-white text-xs font-bold px-3 py-1 rounded-full">
              Completo
            </div>
          )}
        </div>
      )}
      
      <CardHeader className="flex-1">
        {/* Fecha destacada */}
        <div className={`flex items-center gap-4 mb-4 ${compact ? 'mb-2' : ''}`}>
          <div className="flex-shrink-0 text-center">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex flex-col items-center justify-center text-white">
              <div className="text-xs font-medium uppercase">{MONTHS_SHORT[eventDate.getMonth()]}</div>
              <div className="text-2xl font-black">{eventDate.getDate()}</div>
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap gap-2 mb-2">
              <Badge 
                variant={typeColors[event.type] as any} 
                size="sm"
              >
                {event.type}
              </Badge>
              
              <Badge 
                variant={locationColors[event.location_type] as any}
                size="sm"
              >
                {event.location_type}
              </Badge>

              {event.status !== 'upcoming' && (
                <Badge 
                  variant={statusColors[event.status] as any}
                  size="sm"
                >
                  {event.status}
                </Badge>
              )}
            </div>
          </div>
        </div>

        <CardTitle className={`mb-2 line-clamp-2 hover:text-[var(--color-primary)] transition-colors ${compact ? 'text-lg' : ''}`}>
          {event.title}
        </CardTitle>
        
        {!compact && (
          <CardDescription className="line-clamp-2 mb-4">
            {event.description}
          </CardDescription>
        )}

        {/* Info del evento */}
        <div className={`space-y-2 text-sm text-[var(--color-text-secondary)] ${compact ? 'text-xs' : ''}`}>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{formatTime(event.start_time)} - {formatTime(event.end_time)}</span>
          </div>

          {(event.location || event.online_url) && (
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="truncate">
                {event.location_type === 'online' ? 'En línea' : event.location}
              </span>
            </div>
          )}

          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span>
              {event.current_attendees || 0}
              {event.max_attendees && ` / ${event.max_attendees}`} asistentes
            </span>
          </div>
        </div>

        {!compact && event.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {event.tags.slice(0, 3).map((tag) => (
              <span 
                key={tag}
                className="text-xs px-2 py-1 rounded-full bg-[var(--color-base-200)] text-[var(--color-text-secondary)]"
              >
                #{tag}
              </span>
            ))}
            {event.tags.length > 3 && (
              <span className="text-xs px-2 py-1 text-[var(--color-text-secondary)]">
                +{event.tags.length - 3}
              </span>
            )}
          </div>
        )}
      </CardHeader>
    </Card>
  );
}

const MONTHS_SHORT = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
