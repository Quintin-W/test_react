export type ComponentStatus = 'stable' | 'beta' | 'draft';

export interface NavItem {
  label: string;
  to: '/' | '/components' | '/data-playground';
  description: string;
}

export interface ComponentCatalogItem {
  id: string;
  name: string;
  category: string;
  description: string;
  status: ComponentStatus;
  tags: string[];
}

export interface ShowcaseMetric {
  id: string;
  label: string;
  value: string;
  trend: 'up' | 'steady' | 'down';
}
