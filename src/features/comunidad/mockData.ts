import type { Member } from './types';

export const mockMembers: Member[] = [
  {
    id: '1',
    username: 'johndoe',
    name: 'John Doe',
    email: 'john@example.com',
    avatar_url: 'https://i.pravatar.cc/150?img=1',
    bio: 'Full-stack developer passionate about building scalable web applications. Love open source and teaching.',
    role: 'maintainer',
    status: 'active',
    location: 'San Francisco, CA',
    company: 'Tech Startup Inc.',
    skills: [
      { name: 'JavaScript', level: 'expert', yearsOfExperience: 8 },
      { name: 'TypeScript', level: 'expert', yearsOfExperience: 5 },
      { name: 'React', level: 'expert', yearsOfExperience: 6 },
      { name: 'Node.js', level: 'advanced', yearsOfExperience: 7 }
    ],
    specializations: ['Frontend Development', 'System Architecture', 'DevOps'],
    interests: ['Web Performance', 'Accessibility', 'Open Source'],
    social: {
      github: 'https://github.com/johndoe',
      linkedin: 'https://linkedin.com/in/johndoe',
      twitter: 'https://twitter.com/johndoe',
      website: 'https://johndoe.dev'
    },
    joined_at: '2023-01-15T10:00:00Z',
    last_active: '2025-10-27T08:30:00Z',
    contributions_count: 245,
    repositories_count: 12,
    resources_shared: 34,
    events_attended: 18,
    badges: [
      { 
        id: 'b1', 
        name: 'Top Contributor', 
        description: '100+ contributions', 
        icon: '🏆',
        earnedAt: '2024-06-15T00:00:00Z'
      },
      { 
        id: 'b2', 
        name: 'Early Adopter', 
        description: 'Joined in first 100 members', 
        icon: '🚀',
        earnedAt: '2023-01-15T00:00:00Z'
      }
    ],
    reputation_score: 1850,
    available_for_mentoring: true,
    looking_for_opportunities: false,
    open_to_collaborate: true,
    featured: true,
    verified: true
  },
  {
    id: '2',
    username: 'janedoe',
    name: 'Jane Doe',
    email: 'jane@example.com',
    avatar_url: 'https://i.pravatar.cc/150?img=5',
    bio: 'Frontend architect with a passion for creating beautiful, accessible user interfaces.',
    role: 'contributor',
    status: 'active',
    location: 'New York, NY',
    company: 'Design Systems Co.',
    skills: [
      { name: 'React', level: 'expert', yearsOfExperience: 5 },
      { name: 'CSS', level: 'expert', yearsOfExperience: 8 },
      { name: 'TypeScript', level: 'advanced', yearsOfExperience: 4 },
      { name: 'Figma', level: 'advanced', yearsOfExperience: 6 }
    ],
    specializations: ['UI/UX Design', 'Frontend Architecture', 'Design Systems'],
    interests: ['Accessibility', 'Animation', 'Design Tokens'],
    social: {
      github: 'https://github.com/janedoe',
      linkedin: 'https://linkedin.com/in/janedoe',
      portfolio: 'https://janedoe.design'
    },
    joined_at: '2023-03-20T10:00:00Z',
    last_active: '2025-10-26T18:45:00Z',
    contributions_count: 189,
    repositories_count: 8,
    resources_shared: 56,
    events_attended: 22,
    badges: [
      { 
        id: 'b3', 
        name: 'Design Pro', 
        description: 'Excellence in UI/UX', 
        icon: '🎨',
        earnedAt: '2024-03-20T00:00:00Z'
      }
    ],
    reputation_score: 1420,
    available_for_mentoring: true,
    looking_for_opportunities: false,
    open_to_collaborate: true,
    featured: true,
    verified: true
  },
  {
    id: '3',
    username: 'alexsmith',
    name: 'Alex Smith',
    email: 'alex@example.com',
    avatar_url: 'https://i.pravatar.cc/150?img=12',
    bio: 'Backend engineer specializing in distributed systems and cloud architecture.',
    role: 'member',
    status: 'active',
    location: 'Seattle, WA',
    company: 'Cloud Services LLC',
    skills: [
      { name: 'Python', level: 'expert', yearsOfExperience: 7 },
      { name: 'Go', level: 'advanced', yearsOfExperience: 4 },
      { name: 'Docker', level: 'expert', yearsOfExperience: 5 },
      { name: 'Kubernetes', level: 'advanced', yearsOfExperience: 3 }
    ],
    specializations: ['Backend Development', 'Cloud Architecture', 'Microservices'],
    interests: ['Scalability', 'Performance Optimization', 'Container Orchestration'],
    social: {
      github: 'https://github.com/alexsmith',
      linkedin: 'https://linkedin.com/in/alexsmith'
    },
    joined_at: '2023-05-10T10:00:00Z',
    last_active: '2025-10-27T07:15:00Z',
    contributions_count: 142,
    repositories_count: 15,
    resources_shared: 28,
    events_attended: 12,
    badges: [
      { 
        id: 'b4', 
        name: 'Cloud Master', 
        description: 'Cloud expertise', 
        icon: '☁️',
        earnedAt: '2024-05-10T00:00:00Z'
      }
    ],
    reputation_score: 980,
    available_for_mentoring: false,
    looking_for_opportunities: true,
    open_to_collaborate: true,
    featured: false,
    verified: true
  },
  {
    id: '4',
    username: 'sarahj',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    avatar_url: 'https://i.pravatar.cc/150?img=9',
    bio: 'Mobile developer creating cross-platform apps. React Native enthusiast.',
    role: 'member',
    status: 'active',
    location: 'Austin, TX',
    company: 'Mobile First Apps',
    skills: [
      { name: 'React Native', level: 'expert', yearsOfExperience: 5 },
      { name: 'Swift', level: 'advanced', yearsOfExperience: 4 },
      { name: 'Kotlin', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'Flutter', level: 'intermediate', yearsOfExperience: 1 }
    ],
    specializations: ['Mobile Development', 'Cross-Platform', 'App Performance'],
    interests: ['Mobile UX', 'Native Modules', 'Performance'],
    social: {
      github: 'https://github.com/sarahj',
      twitter: 'https://twitter.com/sarahj'
    },
    joined_at: '2023-07-22T10:00:00Z',
    last_active: '2025-10-25T16:20:00Z',
    contributions_count: 98,
    repositories_count: 6,
    resources_shared: 19,
    events_attended: 15,
    badges: [],
    reputation_score: 650,
    available_for_mentoring: true,
    looking_for_opportunities: false,
    open_to_collaborate: true,
    featured: false,
    verified: true
  },
  {
    id: '5',
    username: 'mikebrown',
    name: 'Mike Brown',
    email: 'mike@example.com',
    avatar_url: 'https://i.pravatar.cc/150?img=15',
    bio: 'Junior developer eager to learn and contribute. Looking for mentorship.',
    role: 'member',
    status: 'active',
    location: 'Boston, MA',
    skills: [
      { name: 'JavaScript', level: 'intermediate', yearsOfExperience: 1 },
      { name: 'HTML', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'CSS', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'React', level: 'beginner', yearsOfExperience: 0.5 }
    ],
    specializations: ['Frontend Development'],
    interests: ['Web Development', 'Learning', 'Open Source'],
    social: {
      github: 'https://github.com/mikebrown'
    },
    joined_at: '2024-09-01T10:00:00Z',
    last_active: '2025-10-27T09:00:00Z',
    contributions_count: 23,
    repositories_count: 3,
    resources_shared: 5,
    events_attended: 8,
    badges: [
      { 
        id: 'b5', 
        name: 'First Steps', 
        description: 'Made first contribution', 
        icon: '👋',
        earnedAt: '2024-09-15T00:00:00Z'
      }
    ],
    reputation_score: 180,
    available_for_mentoring: false,
    looking_for_opportunities: true,
    open_to_collaborate: true,
    featured: false,
    verified: false
  },
  {
    id: '6',
    username: 'emilyw',
    name: 'Emily Wilson',
    email: 'emily@example.com',
    avatar_url: 'https://i.pravatar.cc/150?img=16',
    bio: 'Data engineer and ML enthusiast. Building intelligent systems.',
    role: 'contributor',
    status: 'away',
    location: 'Los Angeles, CA',
    company: 'AI Solutions Inc.',
    skills: [
      { name: 'Python', level: 'expert', yearsOfExperience: 6 },
      { name: 'TensorFlow', level: 'advanced', yearsOfExperience: 3 },
      { name: 'SQL', level: 'expert', yearsOfExperience: 7 },
      { name: 'Spark', level: 'advanced', yearsOfExperience: 4 }
    ],
    specializations: ['Data Engineering', 'Machine Learning', 'Big Data'],
    interests: ['AI/ML', 'Data Pipelines', 'MLOps'],
    social: {
      github: 'https://github.com/emilyw',
      linkedin: 'https://linkedin.com/in/emilyw',
      website: 'https://emilywilson.ai'
    },
    joined_at: '2023-04-12T10:00:00Z',
    last_active: '2025-10-15T12:00:00Z',
    contributions_count: 156,
    repositories_count: 10,
    resources_shared: 42,
    events_attended: 14,
    badges: [
      { 
        id: 'b6', 
        name: 'Data Wizard', 
        description: 'Data engineering excellence', 
        icon: '🧙',
        earnedAt: '2024-04-12T00:00:00Z'
      }
    ],
    reputation_score: 1120,
    available_for_mentoring: false,
    looking_for_opportunities: false,
    open_to_collaborate: false,
    featured: false,
    verified: true
  }
];
