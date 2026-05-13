interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <p className="eyebrow">No Results</p>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
