import type { ComponentCatalogItem } from '../../types/showcase';
import { StatusBadge } from '../ui/StatusBadge';

interface CatalogTableProps {
  items: ComponentCatalogItem[];
}

export function CatalogTable({ items }: CatalogTableProps) {
  return (
    <div className="table-shell">
      <table className="catalog-table">
        <thead>
          <tr>
            <th>Component</th>
            <th>Category</th>
            <th>Status</th>
            <th>Tags</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>
                <strong>{item.name}</strong>
                <p>{item.description}</p>
              </td>
              <td>{item.category}</td>
              <td>
                <StatusBadge status={item.status} />
              </td>
              <td>{item.tags.join(' / ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
