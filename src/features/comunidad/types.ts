export type MemberRole = 'member' | 'contributor' | 'maintainer' | 'admin';
export type MemberStatus = 'active' | 'inactive' | 'away';
export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  twitter?: string;
  website?: string;
  portfolio?: string;
}

export interface Skill {
  name: string;
  level: SkillLevel;
  yearsOfExperience?: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: string;
}

export interface Contribution {
  id: string;
  type: 'repository' | 'resource' | 'event' | 'help';
  title: string;
  description: string;
  date: string;
  url?: string;
}

export interface Member {
  id: string;
  username: string;
  name: string;
  email: string;
  avatar_url: string;
  bio: string;
  role: MemberRole;
  status: MemberStatus;
  location?: string;
  company?: string;
  
  // Experiencia y habilidades
  skills: Skill[];
  specializations: string[];
  interests: string[];
  
  // Enlaces sociales
  social: SocialLinks;
  
  // Actividad
  joined_at: string;
  last_active: string;
  contributions_count: number;
  repositories_count: number;
  resources_shared: number;
  events_attended: number;
  
  // Badges y logros
  badges: Badge[];
  reputation_score: number;
  
  // Preferencias
  available_for_mentoring: boolean;
  looking_for_opportunities: boolean;
  open_to_collaborate: boolean;
  
  // Metadata
  featured: boolean;
  verified: boolean;
}

export interface MemberListItem extends Pick<
  Member,
  | 'id'
  | 'username'
  | 'name'
  | 'avatar_url'
  | 'bio'
  | 'role'
  | 'status'
  | 'location'
  | 'company'
  | 'skills'
  | 'specializations'
  | 'contributions_count'
  | 'reputation_score'
  | 'available_for_mentoring'
  | 'looking_for_opportunities'
  | 'open_to_collaborate'
  | 'featured'
  | 'verified'
  | 'last_active'
> {}

export interface MemberFilters {
  role?: MemberRole;
  status?: MemberStatus;
  skills?: string[];
  specializations?: string[];
  location?: string;
  available_for_mentoring?: boolean;
  looking_for_opportunities?: boolean;
  open_to_collaborate?: boolean;
  min_reputation?: number;
  min_contributions?: number;
  verified_only?: boolean;
  search?: string;
}

export interface MemberStats {
  totalMembers: number;
  activeMembers: number;
  contributors: number;
  maintainers: number;
  mentorsAvailable: number;
  lookingForOpportunities: number;
  averageReputation: number;
}
