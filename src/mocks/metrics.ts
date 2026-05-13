import type { ShowcaseMetric } from '../types/showcase';

export const showcaseMetrics: ShowcaseMetric[] = [
  {
    id: 'coverage',
    label: 'Library Coverage',
    value: '24 patterns',
    trend: 'up',
  },
  {
    id: 'readiness',
    label: 'Stable Ratio',
    value: '67%',
    trend: 'steady',
  },
  {
    id: 'contributors',
    label: 'Design Owners',
    value: '6 squads',
    trend: 'up',
  },
  {
    id: 'review',
    label: 'Review Backlog',
    value: '3 drafts',
    trend: 'down',
  },
];
