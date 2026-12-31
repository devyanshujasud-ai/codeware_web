import type { Team } from '@/lib/types';
import { MEMBERS } from './people';

function profiles(domain: string, firstMemberId?: string) {
  const matching = MEMBERS.filter((member) => member.domain === domain);
  const members = matching.filter((member) => !member.isTeamLead);

  // Team leads render separately above the grid. Reorder only this domain's cards.
  const firstIndex = members.findIndex((member) => member.id === firstMemberId);
  if (firstIndex > 0) {
    const [first] = members.splice(firstIndex, 1);
    members.unshift(first);
  }

  return {
    leader: matching.find((member) => member.isTeamLead),
    members,
  };
}

export const TEAMS: Team[] = [
  {
    id: 'web-development',
    name: 'Web Development',
    slug: 'web-development',
    description: 'Explore the tools and ideas behind useful, accessible web experiences.',
    icon: '⌘',
    displayWord: 'STATELESS',
    color: '#00D4FF',
    ...profiles('Web Development', 'devyanshu-suresh-jasud'),
  },
  {
    id: 'blockchain',
    name: 'Blockchain',
    slug: 'blockchain',
    description: 'Learn about decentralized systems, smart contracts, and blockchain technologies.',
    icon: '◇',
    displayWord: 'LEDGER',
    color: '#D4643B',
    ...profiles('Blockchain'),
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    slug: 'machine-learning',
    description: 'Explore data, models, and the methods behind machine learning.',
    icon: '∿',
    displayWord: 'TENSOR',
    color: '#7A9A6B',
    ...profiles('AI/ML', 'himanshu-borikar'),
  },
  {
    id: 'data-structures-and-algorithms',
    name: 'Data Structures & Algorithms',
    slug: 'data-structures-and-algorithms',
    description: 'Practice the problem-solving foundations behind efficient software.',
    icon: '⌘',
    displayWord: 'ALGORITHMS',
    color: '#D9A84E',
    ...profiles('Data Structures & Algorithms'),
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity',
    slug: 'cybersecurity',
    description: 'Explore secure software, digital safety, and the principles of cybersecurity.',
    icon: '⬡',
    displayWord: 'ENCRYPTED',
    color: '#51C4F9',
    ...profiles('Cybersecurity'),
  },
];

// Additional domains submitted in the roster belong only in the Team page filters.
export const TEAM_DIRECTORY: Team[] = [
  ...TEAMS,
  {
    id: 'app-development',
    name: 'App Development',
    slug: 'app-development',
    description: '',
    icon: '▣',
    color: '#00BFFF',
    ...profiles('App Development', 'aryan-belsare'),
  },
  {
    id: 'ui-ux',
    name: 'UI/UX',
    slug: 'ui-ux',
    description: '',
    icon: '◇',
    color: '#A1A6B4',
    ...profiles('UI/UX'),
  },
];
