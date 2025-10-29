import type { Member } from '../types';
import { Badge } from '../../../components/ui/Badge';
import { Card, CardContent, CardHeader } from '../../../components/ui/Card';
import { formatRelativeDate, formatDate } from '../../../lib/utils';

export interface MemberProfileProps {
  member: Member;
}

const ROLE_COLORS: Record<string, string> = {
  admin: 'bg-red-500/20 text-red-400 border-red-500/50',
  maintainer: 'bg-purple-500/20 text-purple-400 border-purple-500/50',
  contributor: 'bg-blue-500/20 text-blue-400 border-blue-500/50',
  member: 'bg-green-500/20 text-green-400 border-green-500/50'
};

const SKILL_LEVEL_COLORS: Record<string, string> = {
  beginner: 'bg-gray-500/20 text-gray-400',
  intermediate: 'bg-blue-500/20 text-blue-400',
  advanced: 'bg-purple-500/20 text-purple-400',
  expert: 'bg-yellow-500/20 text-yellow-400'
};

export function MemberProfile({ member }: MemberProfileProps) {
  return (
    <div className="space-y-6">
      {/* Header con avatar y info básica */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar y estado */}
            <div className="flex flex-col items-center md:items-start gap-4">
              <div className="relative">
                <img
                  src={member.avatar_url}
                  alt={member.name}
                  className="w-32 h-32 rounded-full border-4 border-[var(--color-base-200)]"
                />
                {member.verified && (
                  <div className="absolute bottom-0 right-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center border-4 border-[var(--color-base-100)]">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
              
              <Badge 
                className={`text-sm font-medium border ${ROLE_COLORS[member.role]}`}
                variant="secondary"
              >
                {member.role.toUpperCase()}
              </Badge>
            </div>

            {/* Info principal */}
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-3xl font-black text-[var(--color-text-primary)] mb-1">
                  {member.name}
                </h1>
                <p className="text-lg text-[var(--color-text-secondary)]">
                  @{member.username}
                </p>
                {(member.company || member.location) && (
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-[var(--color-text-secondary)]">
                    {member.company && (
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        {member.company}
                      </span>
                    )}
                    {member.location && (
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {member.location}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <p className="text-base text-[var(--color-text-secondary)] leading-relaxed">
                {member.bio}
              </p>

              {/* Enlaces sociales */}
              {Object.keys(member.social).length > 0 && (
                <div className="flex flex-wrap gap-3">
                  {member.social.github && (
                    <a
                      href={member.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-1.5 bg-[var(--color-base-200)] hover:bg-[var(--color-base-300)] rounded-lg transition-colors text-sm"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                      GitHub
                    </a>
                  )}
                  {member.social.linkedin && (
                    <a
                      href={member.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-1.5 bg-[var(--color-base-200)] hover:bg-[var(--color-base-300)] rounded-lg transition-colors text-sm"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                      LinkedIn
                    </a>
                  )}
                  {member.social.twitter && (
                    <a
                      href={member.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-1.5 bg-[var(--color-base-200)] hover:bg-[var(--color-base-300)] rounded-lg transition-colors text-sm"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                      </svg>
                      Twitter
                    </a>
                  )}
                  {member.social.website && (
                    <a
                      href={member.social.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-1.5 bg-[var(--color-base-200)] hover:bg-[var(--color-base-300)] rounded-lg transition-colors text-sm"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                      Website
                    </a>
                  )}
                </div>
              )}

              {/* Indicadores de disponibilidad */}
              <div className="flex flex-wrap gap-2">
                {member.available_for_mentoring && (
                  <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/30">
                    👨‍🏫 Disponible para mentoría
                  </Badge>
                )}
                {member.looking_for_opportunities && (
                  <Badge className="bg-green-500/10 text-green-400 border-green-500/30">
                    💼 Buscando oportunidades
                  </Badge>
                )}
                {member.open_to_collaborate && (
                  <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/30">
                    🤝 Abierto a colaborar
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-black text-[var(--color-primary)] mb-1">
              {member.reputation_score}
            </div>
            <div className="text-xs text-[var(--color-text-secondary)]">Reputación</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-black text-[var(--color-primary)] mb-1">
              {member.contributions_count}
            </div>
            <div className="text-xs text-[var(--color-text-secondary)]">Contribuciones</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-black text-[var(--color-primary)] mb-1">
              {member.repositories_count}
            </div>
            <div className="text-xs text-[var(--color-text-secondary)]">Repositorios</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-black text-[var(--color-primary)] mb-1">
              {member.events_attended}
            </div>
            <div className="text-xs text-[var(--color-text-secondary)]">Eventos</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Skills */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-black text-[var(--color-text-primary)]">Habilidades</h2>
          </CardHeader>
          <CardContent className="space-y-3">
            {member.skills.map((skill) => (
              <div key={skill.name} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[var(--color-text-primary)]">
                    {skill.name}
                  </span>
                  <Badge 
                    className={`text-xs ${SKILL_LEVEL_COLORS[skill.level]}`}
                    variant="secondary"
                  >
                    {skill.level}
                  </Badge>
                </div>
                {skill.yearsOfExperience && (
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    {skill.yearsOfExperience} {skill.yearsOfExperience === 1 ? 'año' : 'años'} de experiencia
                  </p>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Especializations & Interests */}
        <div className="space-y-6">
          {/* Especializaciones */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-black text-[var(--color-text-primary)]">Especializaciones</h2>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {member.specializations.map((spec) => (
                  <Badge
                    key={spec}
                    className="bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                    variant="secondary"
                  >
                    {spec}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Intereses */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-black text-[var(--color-text-primary)]">Intereses</h2>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {member.interests.map((interest) => (
                  <Badge
                    key={interest}
                    className="bg-[var(--color-base-200)] text-[var(--color-text-primary)]"
                    variant="outline"
                  >
                    {interest}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Badges */}
      {member.badges.length > 0 && (
        <Card>
          <CardHeader>
            <h2 className="text-xl font-black text-[var(--color-text-primary)]">Logros</h2>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {member.badges.map((badge) => (
                <div 
                  key={badge.id}
                  className="flex items-start gap-3 p-3 bg-[var(--color-base-200)] rounded-lg"
                >
                  <span className="text-3xl">{badge.icon}</span>
                  <div className="flex-1">
                    <h3 className="font-black text-[var(--color-text-primary)] text-sm">
                      {badge.name}
                    </h3>
                    <p className="text-xs text-[var(--color-text-secondary)] mb-1">
                      {badge.description}
                    </p>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      Obtenido el {formatDate(new Date(badge.earnedAt))}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Actividad */}
      <Card>
        <CardHeader>
          <h2 className="text-xl font-black text-[var(--color-text-primary)]">Actividad</h2>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[var(--color-text-secondary)]">Miembro desde</span>
            <span className="font-medium text-[var(--color-text-primary)]">
              {formatDate(new Date(member.joined_at))}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-[var(--color-text-secondary)]">Última actividad</span>
            <span className="font-medium text-[var(--color-text-primary)]">
              {formatRelativeDate(member.last_active)}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-[var(--color-text-secondary)]">Recursos compartidos</span>
            <span className="font-medium text-[var(--color-text-primary)]">
              {member.resources_shared}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-[var(--color-text-secondary)]">Estado</span>
            <Badge 
              className={
                member.status === 'active' ? 'bg-green-500/20 text-green-400' :
                member.status === 'away' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-gray-500/20 text-gray-400'
              }
              variant="secondary"
            >
              {member.status === 'active' ? 'Activo' : member.status === 'away' ? 'Ausente' : 'Inactivo'}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
