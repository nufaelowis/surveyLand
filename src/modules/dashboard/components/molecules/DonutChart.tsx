interface DonutSegment {
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  segments: DonutSegment[];
}

export default function DonutChart({ segments }: DonutChartProps) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;

  const segmentsWithOffset = segments.reduce(
    (acc, segment) => {
      acc.items.push({ ...segment, offset: acc.cumulative });
      acc.cumulative += segment.value;
      return acc;
    },
    { cumulative: 0, items: [] as (DonutSegment & { offset: number })[] },
  ).items;

  return (
    <svg viewBox="0 0 100 100" className="w-44 h-44 -rotate-90">
      <circle
        cx="50"
        cy="50"
        r={radius}
        fill="none"
        stroke="var(--color-form)"
        strokeWidth="14"
      />
      {segmentsWithOffset.map((segment) => {
        if (segment.value === 0) return null;
        const strokeDasharray = `${(segment.value / 100) * circumference} ${circumference}`;
        const strokeDashoffset = -((segment.offset / 100) * circumference);
        return (
          <circle
            key={segment.label}
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={segment.color}
            strokeWidth="14"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
          />
        );
      })}
    </svg>
  );
}
