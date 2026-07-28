// components/dashboard/KpiCard.tsx
'use client';

interface KpiCardProps {
  label: string;
  value: number;
  icon: string;
  color?: 'primary' | 'success' | 'warning' | 'danger';
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
  subtitle?: string;
}

export function KpiCard({
  label,
  value,
  icon,
  color = 'primary',
  trend,
  subtitle,
}: KpiCardProps) {
  const colorMap = {
    primary: 'text-primary bg-primary bg-opacity-10',
    success: 'text-success bg-success bg-opacity-10',
    warning: 'text-warning bg-warning bg-opacity-10',
    danger: 'text-danger bg-danger bg-opacity-10',
  };

  return (
    <div className="card flex flex-col">
      {/* Header: Icon + Label */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-dark-text opacity-70 mb-1">{label}</p>
          <h3 className="text-3xl font-bold text-dark-text">{value.toLocaleString()}</h3>
          {subtitle && <p className="text-xs text-dark-text opacity-60 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-lg ${colorMap[color]} text-lg`}>{icon}</div>
      </div>

      {/* Trend */}
      {trend && (
        <div className="flex items-center gap-1 text-xs">
          <span className={trend.direction === 'up' ? 'text-success' : 'text-danger'}>
            {trend.direction === 'up' ? '↑' : '↓'}
          </span>
          <span className={trend.direction === 'up' ? 'text-success' : 'text-danger'}>
            {trend.value}% vs mes anterior
          </span>
        </div>
      )}
    </div>
  );
}
