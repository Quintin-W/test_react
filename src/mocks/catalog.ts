import type { ComponentCatalogItem } from '../types/showcase';

export const componentCatalog: ComponentCatalogItem[] = [
  {
    id: 'hero-banner',
    name: 'Hero Banner',
    category: 'Layout',
    description: 'A wide editorial header block for category intros and product narratives.',
    status: 'stable',
    tags: ['headline', 'featured', 'marketing'],
  },
  {
    id: 'metric-stack',
    name: 'Metric Stack',
    category: 'Data Display',
    description: 'Compact KPI cards with status tone and short trend context.',
    status: 'stable',
    tags: ['analytics', 'overview', 'dashboard'],
  },
  {
    id: 'tag-cluster',
    name: 'Tag Cluster',
    category: 'Navigation',
    description: 'A flexible chip-based navigation pattern for browsing grouped content.',
    status: 'beta',
    tags: ['filters', 'tags', 'browse'],
  },
  {
    id: 'insight-panel',
    name: 'Insight Panel',
    category: 'Content',
    description: 'Narrative side panel for principles, release notes, and documentation callouts.',
    status: 'stable',
    tags: ['docs', 'notes', 'copy'],
  },
  {
    id: 'empty-stage',
    name: 'Empty Stage',
    category: 'Feedback',
    description: 'Friendly empty state with next-step suggestions for search and filtering flows.',
    status: 'draft',
    tags: ['empty', 'fallback', 'guidance'],
  },
  {
    id: 'comparison-table',
    name: 'Comparison Table',
    category: 'Data Display',
    description: 'Dense tabular view for comparing readiness, ownership, and design coverage.',
    status: 'beta',
    tags: ['table', 'catalog', 'comparison'],
  },
];
