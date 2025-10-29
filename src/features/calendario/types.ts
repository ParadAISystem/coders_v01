export interface Event {
  id: string;
  title: string;
  description: string;
  type: EventType;
  date: string;
  start_time: string;
  end_time: string;
  location?: string;
  location_type: LocationType;
  online_url?: string;
  organizer: string;
  organizer_avatar?: string;
  max_attendees?: number;
  current_attendees?: number;
  tags: string[];
  difficulty?: 'beginner' | 'intermediate' | 'advanced' | 'all';
  thumbnail_url?: string;
  created_at: string;
  updated_at: string;
  is_full?: boolean;
  is_registered?: boolean;
  status: EventStatus;
}

export type EventType = 
  | 'workshop'
  | 'hackathon'
  | 'meetup'
  | 'conference'
  | 'webinar'
  | 'networking'
  | 'charla'
  | 'otro';

export type LocationType = 
  | 'presencial'
  | 'online'
  | 'hibrido';

export type EventStatus = 
  | 'upcoming'
  | 'ongoing'
  | 'completed'
  | 'cancelled';

export interface EventFilters {
  type?: EventType;
  location_type?: LocationType;
  tags?: string[];
  difficulty?: Event['difficulty'];
  month?: number;
  year?: number;
}

export interface CalendarDay {
  date: Date;
  day: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  events: Event[];
}

export const EVENT_TYPES: Record<EventType, string> = {
  workshop: 'Workshop',
  hackathon: 'Hackathon',
  meetup: 'Meetup',
  conference: 'Conferencia',
  webinar: 'Webinar',
  networking: 'Networking',
  charla: 'Charla',
  otro: 'Otro'
};

export const LOCATION_TYPES: Record<LocationType, string> = {
  presencial: 'Presencial',
  online: 'Online',
  hibrido: 'Híbrido'
};

export const EVENT_STATUS: Record<EventStatus, string> = {
  upcoming: 'Próximo',
  ongoing: 'En curso',
  completed: 'Finalizado',
  cancelled: 'Cancelado'
};

export const DIFFICULTY_LEVELS: Record<NonNullable<Event['difficulty']>, string> = {
  beginner: 'Principiante',
  intermediate: 'Intermedio',
  advanced: 'Avanzado',
  all: 'Todos los niveles'
};

export const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

export const DAYS_OF_WEEK = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
