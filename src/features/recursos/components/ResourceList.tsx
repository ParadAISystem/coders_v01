import { type Resource } from '../types';
import { ResourceCard } from './ResourceCard';
import { Spinner } from '../../../components/ui/Spinner';

export interface ResourceListProps {
  resources: Resource[];
  isLoading?: boolean;
  onResourceClick?: (resource: Resource) => void;
}

export function ResourceList({ resources, isLoading, onResourceClick }: ResourceListProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="xl" />
      </div>
    );
  }

  if (resources.length === 0) {
    return (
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
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
          />
        </svg>
        <h3 className="text-xl font-black text-[var(--color-text-primary)] mb-2">
          No se encontraron recursos
        </h3>
        <p className="text-[var(--color-text-secondary)] text-center max-w-md">
          Intenta ajustar los filtros o buscar con otros términos.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {resources.map((resource) => (
        <ResourceCard
          key={resource.id}
          resource={resource}
          onClick={() => onResourceClick?.(resource)}
        />
      ))}
    </div>
  );
}
