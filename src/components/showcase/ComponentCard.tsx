import type { ComponentCatalogItem } from '../../types/showcase';
import { StatusBadge } from '../ui/StatusBadge';

interface ComponentCardProps {
  item: ComponentCatalogItem;
}

export function ComponentCard({ item }: ComponentCardProps) {
  return (
    <article className="catalog-card">
      <div className="catalog-card-top">
        <div>
          <p className="catalog-label">{item.category}</p>
          <h3>{item.name}</h3>
        </div>
        <StatusBadge status={item.status} />
      </div>
      <p>{item.description}</p>
      <div className="tag-row">
        {item.tags.map((tag) => (
          <span key={tag} className="tag-pill">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
