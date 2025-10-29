import { type ResourceCategory, type Resource, RESOURCE_CATEGORIES, DIFFICULTY_LEVELS } from '../types';
import { Badge } from '../../../components/ui';

export interface ResourceFiltersProps {
  selectedCategory?: ResourceCategory;
  selectedDifficulty?: Resource['difficulty'];
  selectedTags?: string[];
  availableTags?: string[];
  onCategoryChange: (category?: ResourceCategory) => void;
  onDifficultyChange: (difficulty?: Resource['difficulty']) => void;
  onTagsChange: (tags: string[]) => void;
  onClearFilters: () => void;
}

export function ResourceFilters({
  selectedCategory,
  selectedDifficulty,
  selectedTags = [],
  availableTags = [],
  onCategoryChange,
  onDifficultyChange,
  onTagsChange,
  onClearFilters
}: ResourceFiltersProps) {
  const hasActiveFilters = selectedCategory || selectedDifficulty || selectedTags.length > 0;

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      onTagsChange(selectedTags.filter(t => t !== tag));
    } else {
      onTagsChange([...selectedTags, tag]);
    }
  };

  return (
    <div className="bg-[var(--color-base-100)] rounded-xl p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-black text-[var(--color-text-primary)]">
          Filtros
        </h3>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-sm text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors"
          >
            Limpiar todo
          </button>
        )}
      </div>

      {/* Categorías */}
      <div>
        <h4 className="text-sm font-medium text-[var(--color-text-primary)] mb-3">
          Categoría
        </h4>
        <div className="flex flex-wrap gap-2">
          {Object.entries(RESOURCE_CATEGORIES).map(([key, label]) => (
            <Badge
              key={key}
              variant={selectedCategory === key ? 'primary' : 'muted'}
              size="md"
              className="cursor-pointer transition-all hover:scale-105"
              onClick={() => onCategoryChange(selectedCategory === key ? undefined : key as ResourceCategory)}
            >
              {label}
            </Badge>
          ))}
        </div>
      </div>

      {/* Nivel de Dificultad */}
      <div>
        <h4 className="text-sm font-medium text-[var(--color-text-primary)] mb-3">
          Nivel
        </h4>
        <div className="flex flex-wrap gap-2">
          {Object.entries(DIFFICULTY_LEVELS).map(([key, label]) => (
            <Badge
              key={key}
              variant={selectedDifficulty === key ? 'secondary' : 'muted'}
              size="md"
              className="cursor-pointer transition-all hover:scale-105"
              onClick={() => onDifficultyChange(selectedDifficulty === key ? undefined : key as Resource['difficulty'])}
            >
              {label}
            </Badge>
          ))}
        </div>
      </div>

      {/* Tags */}
      {availableTags.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-[var(--color-text-primary)] mb-3">
            Etiquetas
          </h4>
          <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto">
            {availableTags.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`text-sm px-3 py-1.5 rounded-full transition-all ${
                  selectedTags.includes(tag)
                    ? 'bg-[var(--color-accent)] text-white'
                    : 'bg-[var(--color-base-200)] text-[var(--color-text-secondary)] hover:bg-[var(--color-base-100)]'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Resumen de filtros activos */}
      {hasActiveFilters && (
        <div className="pt-4 border-t border-[var(--color-base-200)]">
          <p className="text-xs text-[var(--color-text-secondary)]">
            {[
              selectedCategory && '1 categoría',
              selectedDifficulty && '1 nivel',
              selectedTags.length > 0 && `${selectedTags.length} etiqueta${selectedTags.length > 1 ? 's' : ''}`
            ].filter(Boolean).join(' • ')} seleccionado{hasActiveFilters ? 's' : ''}
          </p>
        </div>
      )}
    </div>
  );
}
