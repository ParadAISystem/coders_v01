import type { MemberListItem } from '../types';
import { Card, CardContent, CardHeader } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { formatRelativeDate } from '../../../lib/utils';

export interface MemberCardProps {
  member: MemberListItem;
  onClick?: (member: MemberListItem) => void;
  showDetails?: boolean;
}

const ROLE_COLORS: Record<string, string> = {
  admin: 'bg-red-500/20 text-red-400 border-red-500/50',
  maintainer: 'bg-purple-500/20 text-purple-400 border-purple-500/50',
  contributor: 'bg-blue-500/20 text-blue-400 border-blue-500/50',
  member: 'bg-green-500/20 text-green-400 border-green-500/50'
};

const STATUS_INDICATORS: Record<string, { color: string; label: string }> = {
  active: { color: 'bg-green-500', label: 'Activo' },
  away: { color: 'bg-yellow-500', label: 'Ausente' },
  inactive: { color: 'bg-gray-500', label: 'Inactivo' }
};

export function MemberCard({ 
  member, 
  onClick,
  showDetails = true
}: MemberCardProps) {
  const handleClick = () => {
    onClick?.(member);
  };

  const topSkills = member.skills.slice(0, 3);
  const statusInfo = STATUS_INDICATORS[member.status];

  return (
    <Card
      className={`
        relative overflow-hidden transition-all hover:shadow-lg cursor-pointer
        ${member.featured ? 'ring-2 ring-[var(--color-primary)]' : ''}
        hover:border-[var(--color-primary)]/50
      `}
      onClick={handleClick}
    >
      {/* Badge de featured */}
      {member.featured && (
        <div className="absolute top-4 right-4 z-10">
          <Badge className="bg-[var(--color-primary)] text-white text-xs font-black">
            ⭐ DESTACADO
          </Badge>
        </div>
      )}

      <CardHeader className="pb-3">
        {/* Header con avatar y nombre */}
        <div className="flex items-start gap-3">
          <div className="relative">
            <img
              src={member.avatar_url}
              alt={member.name}
              className="w-16 h-16 rounded-full border-2 border-[var(--color-base-200)]"
            />
            {/* Indicador de estado */}
            <div 
              className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-[var(--color-base-100)] ${statusInfo.color}`}
              title={statusInfo.label}
            />
            {/* Indicador de verificado */}
            {member.verified && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-black text-[var(--color-text-primary)] truncate">
              {member.name}
            </h3>
            <p className="text-xs text-[var(--color-text-secondary)]">
              @{member.username}
            </p>
            {(member.company || member.location) && (
              <p className="text-xs text-[var(--color-text-secondary)] mt-1 flex items-center gap-2">
                {member.company && (
                  <span className="flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    {member.company}
                  </span>
                )}
                {member.company && member.location && <span>•</span>}
                {member.location && (
                  <span className="flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {member.location}
                  </span>
                )}
              </p>
            )}
          </div>

          {/* Role badge */}
          <Badge 
            className={`text-xs font-medium border ${ROLE_COLORS[member.role]}`}
            variant="secondary"
          >
            {member.role.toUpperCase()}
          </Badge>
        </div>

        {/* Bio */}
        <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2 leading-relaxed mt-2">
          {member.bio}
        </p>
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Skills principales */}
        {topSkills.length > 0 && (
          <div>
            <p className="text-xs font-medium text-[var(--color-text-secondary)] mb-2">Habilidades principales</p>
            <div className="flex flex-wrap gap-1">
              {topSkills.map((skill) => (
                <Badge
                  key={skill.name}
                  className="text-xs bg-[var(--color-base-200)] text-[var(--color-text-primary)] border-transparent"
                  variant="outline"
                >
                  {skill.name}
                </Badge>
              ))}
              {member.skills.length > 3 && (
                <Badge
                  className="text-xs bg-[var(--color-base-200)] text-[var(--color-text-secondary)] border-transparent"
                  variant="outline"
                >
                  +{member.skills.length - 3}
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* Especializaciones */}
        {member.specializations.length > 0 && (
          <div>
            <p className="text-xs font-medium text-[var(--color-text-secondary)] mb-1">Especializaciones</p>
            <div className="flex flex-wrap gap-1">
              {member.specializations.slice(0, 2).map((spec) => (
                <span
                  key={spec}
                  className="px-2 py-0.5 bg-[var(--color-primary)]/10 text-[var(--color-primary)] rounded-full text-xs"
                >
                  {spec}
                </span>
              ))}
              {member.specializations.length > 2 && (
                <span className="px-2 py-0.5 bg-[var(--color-base-200)] text-[var(--color-text-secondary)] rounded-full text-xs">
                  +{member.specializations.length - 2}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Stats y disponibilidad */}
        {showDetails && (
          <div className="pt-3 border-t border-[var(--color-base-200)] space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[var(--color-text-secondary)]">Reputación</span>
              <span className="font-black text-[var(--color-primary)]">{member.reputation_score}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[var(--color-text-secondary)]">Contribuciones</span>
              <span className="font-medium text-[var(--color-text-primary)]">{member.contributions_count}</span>
            </div>

            {/* Indicators de disponibilidad */}
            <div className="flex flex-wrap gap-1 mt-2">
              {member.available_for_mentoring && (
                <Badge className="text-xs bg-blue-500/10 text-blue-400 border-blue-500/30">
                  👨‍🏫 Mentor
                </Badge>
              )}
              {member.looking_for_opportunities && (
                <Badge className="text-xs bg-green-500/10 text-green-400 border-green-500/30">
                  💼 Disponible
                </Badge>
              )}
              {member.open_to_collaborate && (
                <Badge className="text-xs bg-purple-500/10 text-purple-400 border-purple-500/30">
                  🤝 Colaborar
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* Última actividad */}
        <div className="text-xs text-[var(--color-text-secondary)] flex items-center gap-1">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Activo {formatRelativeDate(member.last_active)}
        </div>
      </CardContent>
    </Card>
  );
}
