type MetricCardProps = {
  label: string;
  value: number;
  detail: string;
  tone: "green" | "amber" | "rose" | "blue";
};

export function MetricCard({ label, value, detail, tone }: MetricCardProps) {
  return (
    <article className={`metric-card metric-${tone}`}>
      <p>{label}</p>
      <strong>{value}</strong>
      <span>{detail}</span>
    </article>
  );
}
