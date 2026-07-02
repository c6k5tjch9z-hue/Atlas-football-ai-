type Props = {
  home: string;
  away: string;
  competition: string;
  time: string;
  aiScore: number;
  bestBet: string;
  confidence: number;
  value: string;
  risk: string;
};

export function MatchCard(props: Props) {
  return (
    <article className="match-card">
      <div className="match-top">
        <span>{props.competition}</span>
        <b>{props.time}</b>
      </div>

      <div className="teams">
        <strong>{props.home}</strong>
        <span>vs</span>
        <strong>{props.away}</strong>
      </div>

      <div className="score-row">
        <div>
          <span>Score IA</span>
          <strong>{props.aiScore}</strong>
        </div>
        <div>
          <span>Confianza</span>
          <strong>{props.confidence}%</strong>
        </div>
        <div>
          <span>Value</span>
          <strong>{props.value}</strong>
        </div>
      </div>

      <div className="recommendation">
        <span>Mejor lectura</span>
        <strong>{props.bestBet}</strong>
        <small>Riesgo: {props.risk}</small>
      </div>
    </article>
  );
}
