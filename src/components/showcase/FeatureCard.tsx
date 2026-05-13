import type { ComponentCatalogItem } from '../../types/showcase';
import { StatusBadge } from '../ui/StatusBadge';

interface FeatureCardProps {
  item: ComponentCatalogItem;
}

export function FeatureCard({ item }: FeatureCardProps) {
  return (
    <article className="feature-card">
      <div className="feature-card-header">
        <span className="category-pill">{item.category}</span>
        <StatusBadge status={item.status} />
      </div>
      <h3>{item.name}</h3>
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
