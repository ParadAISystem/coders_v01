import { type Resource } from '../types';
import { Card, CardHeader, CardTitle, CardDescription, Badge } from '../../../components/ui';
import { formatDate } from '../../../lib/utils';

export interface ResourceCardProps {
  resource: Resource;
  onClick?: () => void;
}

export function ResourceCard({ resource, onClick }: ResourceCardProps) {
  const categoryColors: Record<string, string> = {
    documentacion: 'primary',
    tutorial: 'secondary',
    articulo: 'accent',
    video: 'muted',
    libro: 'primary',
    herramienta: 'secondary',
    curso: 'accent',
    otro: 'muted'
  };

  const difficultyColors: Record<string, string> = {
    beginner: 'primary',
    intermediate: 'secondary',
    advanced: 'accent'
  };

  return (
    <Card 
      hover 
      variant="default" 
      className="cursor-pointer h-full flex flex-col"
      onClick={onClick}
    >
      {resource.thumbnail_url && (
        <div className="relative w-full h-48 overflow-hidden rounded-t-xl mb-4">
          <img 
            src={resource.thumbnail_url} 
            alt={resource.title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      )}
      
      <CardHeader className="flex-1">
        <div className="flex flex-wrap gap-2 mb-3">
          <Badge 
            variant={categoryColors[resource.category] as any} 
            size="sm"
          >
            {resource.category}
          </Badge>
          
          {resource.difficulty && (
            <Badge 
              variant={difficultyColors[resource.difficulty] as any}
              size="sm"
            >
              {resource.difficulty}
            </Badge>
          )}
        </div>

        <CardTitle className="mb-2 line-clamp-2 hover:text-[var(--color-primary)] transition-colors">
          {resource.title}
        </CardTitle>
        
        <CardDescription className="line-clamp-3 mb-4">
          {resource.description}
        </CardDescription>

        <div className="flex flex-wrap gap-2 mb-3">
          {resource.tags.slice(0, 3).map((tag) => (
            <span 
              key={tag}
              className="text-xs px-2 py-1 rounded-full bg-[var(--color-base-200)] text-[var(--color-text-secondary)]"
            >
              #{tag}
            </span>
          ))}
          {resource.tags.length > 3 && (
            <span className="text-xs px-2 py-1 text-[var(--color-text-secondary)]">
              +{resource.tags.length - 3} más
            </span>
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)] mt-auto pt-3 border-t border-[var(--color-base-200)]">
          <div className="flex items-center gap-3">
            {resource.views !== undefined && (
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                {resource.views}
              </span>
            )}
            
            {resource.likes !== undefined && (
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {resource.likes}
              </span>
            )}
          </div>
          
          <time dateTime={resource.created_at}>
            {formatDate(resource.created_at)}
          </time>
        </div>
      </CardHeader>
    </Card>
  );
}
