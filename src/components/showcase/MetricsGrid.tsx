import type { ShowcaseMetric } from '../../types/showcase';

interface MetricsGridProps {
  metrics: ShowcaseMetric[];
}

const trendLabel: Record<ShowcaseMetric['trend'], string> = {
  up: 'Trending up',
  steady: 'Holding steady',
  down: 'Needs review',
};

export function MetricsGrid({ metrics }: MetricsGridProps) {
  return (
    <div className="metrics-grid">
      {metrics.map((metric) => (
        <article key={metric.id} className="metric-card">
          <p className="catalog-label">{metric.label}</p>
          <strong>{metric.value}</strong>
          <span className={`trend trend-${metric.trend}`}>{trendLabel[metric.trend]}</span>
        </article>
      ))}
    </div>
  );
}
