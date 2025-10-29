import { useState, useMemo } from 'react';
import { type Event, type EventFilters, type EventType, type LocationType } from '../types';

export function useCalendar(initialEvents: Event[]) {
  const [filters, setFilters] = useState<EventFilters>({});
  const [view, setView] = useState<'list' | 'calendar'>('calendar');

  // Filtrar eventos basado en los filtros activos
  const filteredEvents = useMemo(() => {
    return initialEvents.filter(event => {
      // Filtro por tipo
      if (filters.type && event.type !== filters.type) {
        return false;
      }

      // Filtro por tipo de ubicación
      if (filters.location_type && event.location_type !== filters.location_type) {
        return false;
      }

      // Filtro por dificultad
      if (filters.difficulty && event.difficulty !== filters.difficulty) {
        return false;
      }

      // Filtro por tags (el evento debe tener al menos uno de los tags seleccionados)
      if (filters.tags && filters.tags.length > 0) {
        const hasMatchingTag = filters.tags.some(tag => event.tags.includes(tag));
        if (!hasMatchingTag) {
          return false;
        }
      }

      // Filtro por mes/año
      if (filters.month !== undefined || filters.year !== undefined) {
        const eventDate = new Date(event.date);
        const eventMonth = eventDate.getMonth();
        const eventYear = eventDate.getFullYear();

        if (filters.month !== undefined && eventMonth !== filters.month) {
          return false;
        }
        if (filters.year !== undefined && eventYear !== filters.year) {
          return false;
        }
      }

      return true;
    });
  }, [initialEvents, filters]);

  // Separar eventos por estado
  const upcomingEvents = useMemo(() => {
    return filteredEvents.filter(event => event.status === 'upcoming')
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [filteredEvents]);

  const pastEvents = useMemo(() => {
    return filteredEvents.filter(event => event.status === 'completed')
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [filteredEvents]);

  // Extraer todos los tags únicos
  const availableTags = useMemo(() => {
    const tagsSet = new Set<string>();
    initialEvents.forEach(event => {
      event.tags.forEach(tag => tagsSet.add(tag));
    });
    return Array.from(tagsSet).sort();
  }, [initialEvents]);

  // Funciones para actualizar filtros
  const setType = (type?: EventType) => {
    setFilters(prev => ({ ...prev, type }));
  };

  const setLocationType = (location_type?: LocationType) => {
    setFilters(prev => ({ ...prev, location_type }));
  };

  const setDifficulty = (difficulty?: Event['difficulty']) => {
    setFilters(prev => ({ ...prev, difficulty }));
  };

  const setTags = (tags: string[]) => {
    setFilters(prev => ({ ...prev, tags }));
  };

  const setMonthYear = (month?: number, year?: number) => {
    setFilters(prev => ({ ...prev, month, year }));
  };

  const clearFilters = () => {
    setFilters({});
  };

  const hasActiveFilters = Boolean(
    filters.type ||
    filters.location_type ||
    filters.difficulty ||
    (filters.tags && filters.tags.length > 0) ||
    filters.month !== undefined ||
    filters.year !== undefined
  );

  return {
    filters,
    filteredEvents,
    upcomingEvents,
    pastEvents,
    availableTags,
    view,
    setView,
    setType,
    setLocationType,
    setDifficulty,
    setTags,
    setMonthYear,
    clearFilters,
    hasActiveFilters,
    totalCount: filteredEvents.length,
    upcomingCount: upcomingEvents.length,
    pastCount: pastEvents.length
  };
}
