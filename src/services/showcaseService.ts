import { componentCatalog } from '../mocks/catalog';
import { withDelay } from '../mocks/helpers';
import { showcaseMetrics } from '../mocks/metrics';
import type { ComponentCatalogItem, ShowcaseMetric } from '../types/showcase';

function cloneCatalog(): ComponentCatalogItem[] {
  return componentCatalog.map((item) => ({
    ...item,
    tags: [...item.tags],
  }));
}

function cloneMetrics(): ShowcaseMetric[] {
  return showcaseMetrics.map((item) => ({ ...item }));
}

export async function getFeaturedComponents(): Promise<ComponentCatalogItem[]> {
  return withDelay(cloneCatalog().slice(0, 3), 300);
}

export async function getComponentCatalog(): Promise<ComponentCatalogItem[]> {
  return withDelay(cloneCatalog(), 500);
}

export async function getShowcaseMetrics(): Promise<ShowcaseMetric[]> {
  return withDelay(cloneMetrics(), 650);
}
