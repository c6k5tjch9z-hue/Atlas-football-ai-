type Props = {
  market: string;
  line: string;
  fairOdds: number;
  bestOdds: number;
  value: string;
  score: number;
};

export function ValueBetCard(props: Props) {
  return (
    <article className="value-card">
      <div className="value-head">
        <span>{props.market}</span>
        <strong>{props.score}</strong>
      </div>
      <h3>{props.line}</h3>
      <div className="odds-grid">
        <div>
          <span>Cuota justa</span>
          <b>{props.fairOdds}</b>
        </div>
        <div>
          <span>Mejor cuota</span>
          <b>{props.bestOdds}</b>
        </div>
        <div>
          <span>Value</span>
          <b>{props.value}</b>
        </div>
      </div>
    </article>
  );
}
