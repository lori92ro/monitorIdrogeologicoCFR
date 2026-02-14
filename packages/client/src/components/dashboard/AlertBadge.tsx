interface AlertBadgeProps {
  level: number;
  className?: string;
}

const ALERT_CONFIG: Record<number, { label: string; classes: string }> = {
  0: { label: 'Normale', classes: 'bg-green-100 text-green-800' },
  1: { label: 'Allerta 1', classes: 'bg-orange-100 text-orange-800' },
  2: { label: 'Allerta 2', classes: 'bg-red-100 text-red-800' },
};

export default function AlertBadge({ level, className = '' }: AlertBadgeProps) {
  const config = ALERT_CONFIG[level] || ALERT_CONFIG[0];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${config.classes} ${className}`}>
      {config.label}
    </span>
  );
}
