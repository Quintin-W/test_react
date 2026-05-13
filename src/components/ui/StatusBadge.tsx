import type { ComponentStatus } from '../../types/showcase';

interface StatusBadgeProps {
  status: ComponentStatus;
}

const statusLabel: Record<ComponentStatus, string> = {
  stable: 'Stable',
  beta: 'Beta',
  draft: 'Draft',
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={`status-badge status-${status}`}>{statusLabel[status]}</span>;
}
