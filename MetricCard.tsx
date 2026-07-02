type Props = {
  label: string;
  value: string | number;
  note?: string;
};

export function MetricCard({ label, value, note }: Props) {
  return (
    <div className="metric-card">
      <span>{label}</span>
      <strong>{value}</strong>
      {note ? <small>{note}</small> : null}
    </div>
  );
}
