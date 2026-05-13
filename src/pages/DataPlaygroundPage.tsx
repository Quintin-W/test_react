import { useEffect, useState } from 'react';
import { CatalogTable } from '../components/showcase/CatalogTable';
import { MetricsGrid } from '../components/showcase/MetricsGrid';
import { EmptyState } from '../components/ui/EmptyState';
import { SectionHeading } from '../components/ui/SectionHeading';
import { getComponentCatalog, getShowcaseMetrics } from '../services/showcaseService';
import type { ComponentCatalogItem, ShowcaseMetric } from '../types/showcase';

export function DataPlaygroundPage() {
  const [metrics, setMetrics] = useState<ShowcaseMetric[]>([]);
  const [catalog, setCatalog] = useState<ComponentCatalogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);

      const [metricData, catalogData] = await Promise.all([
        getShowcaseMetrics(),
        getComponentCatalog(),
      ]);

      if (active) {
        setMetrics(metricData);
        setCatalog(catalogData);
        setLoading(false);
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredCatalog = !normalizedQuery
    ? catalog
    : catalog.filter((item) => {
        return [item.name, item.category, item.description, item.tags.join(' ')].some((field) =>
          field.toLowerCase().includes(normalizedQuery),
        );
      });

  return (
    <div className="page-stack">
      <section className="content-section">
        <SectionHeading
          eyebrow="Async Mock Layer"
          title="数据状态与目录查询演示"
          description="这里通过 Promise 化的 mock service 驱动页面，预演真实接口接入后的消费方式。"
        />

        {loading ? (
          <div className="loading-panel">
            <div className="loading-dot" />
            <p>Loading mock metrics and catalog...</p>
          </div>
        ) : (
          <>
            <MetricsGrid metrics={metrics} />

            <div className="data-toolbar">
              <div>
                <p className="catalog-sidebar-title">Catalog Query</p>
                <p className="section-description">输入关键词查看成功态与空状态的切换。</p>
              </div>
              <label className="search-field">
                <span className="sr-only">Search catalog</span>
                <input
                  type="search"
                  placeholder="Search by name, category, description, or tag"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>
            </div>

            {filteredCatalog.length > 0 ? (
              <CatalogTable items={filteredCatalog} />
            ) : (
              <EmptyState
                title="没有匹配的 mock 数据"
                description="可以尝试搜索 Layout、Data Display、beta 等关键字，或清空搜索恢复完整目录。"
              />
            )}
          </>
        )}
      </section>
    </div>
  );
}
