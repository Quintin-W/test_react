import { useEffect, useState } from 'react';
import { ComponentCard } from '../components/showcase/ComponentCard';
import { SectionHeading } from '../components/ui/SectionHeading';
import { getComponentCatalog } from '../services/showcaseService';
import type { ComponentCatalogItem } from '../types/showcase';

const allCategory = 'All Categories';

export function ComponentsPage() {
  const [items, setItems] = useState<ComponentCatalogItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(allCategory);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    void getComponentCatalog().then((data) => {
      if (active) {
        setItems(data);
        setLoading(false);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const categories = [allCategory, ...Array.from(new Set(items.map((item) => item.category)))];
  const visibleItems =
    selectedCategory === allCategory
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div className="page-stack">
      <section className="content-section">
        <SectionHeading
          eyebrow="Catalog View"
          title="组件分类与展示骨架"
          description="左侧按类别浏览，右侧展示组件卡片与状态标签，适合继续扩展真实文档页。"
        />
        <div className="catalog-layout">
          <aside className="catalog-sidebar">
            <p className="catalog-sidebar-title">Browse by Category</p>
            <div className="filter-list" role="tablist" aria-label="Categories">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={category === selectedCategory ? 'filter-chip active' : 'filter-chip'}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="sidebar-note">
              <h3>Usage Notes</h3>
              <p>组件页当前聚焦“目录浏览 + 标签状态 + 简短说明”，后续可以继续挂接详情弹层或 MDX 文档。</p>
            </div>
          </aside>
          {loading ? (
            <div className="loading-panel">
              <div className="loading-dot" />
              <p>Loading component catalog...</p>
            </div>
          ) : (
            <div className="catalog-grid">
              {visibleItems.map((item) => (
                <ComponentCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
