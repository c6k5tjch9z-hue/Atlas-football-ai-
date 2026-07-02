type Props = {
  name: string;
  tag: string;
  icon: string;
  status: string;
};

export function CompetitionCard({ name, tag, icon, status }: Props) {
  return (
    <article className="competition-card">
      <div className="competition-icon">{icon}</div>
      <div>
        <strong>{name}</strong>
        <span>{tag}</span>
      </div>
      <small>{status}</small>
    </article>
  );
}
