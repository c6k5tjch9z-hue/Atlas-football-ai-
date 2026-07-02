import { Brain, Diamond, Trophy, Bell, ShieldCheck } from "lucide-react";
import { competitions, featuredMatches, valueBets, alerts } from "@/data/mock";
import { MetricCard } from "@/components/MetricCard";
import { MatchCard } from "@/components/MatchCard";
import { CompetitionCard } from "@/components/CompetitionCard";
import { ValueBetCard } from "@/components/ValueBetCard";

export default function Home() {
  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="logo">A</div>
          <div>
            <strong>Atlas</strong>
            <span>Football AI</span>
          </div>
        </div>

        <nav>
          <a className="active">Inicio</a>
          <a>Partidos</a>
          <a>Value Bets</a>
          <a>Competiciones</a>
          <a>Jugadores</a>
          <a>Equipos</a>
          <a>IA Coach</a>
        </nav>

        <div className="side-note">
          <ShieldCheck size={18} />
          <p>Regla base: si un dato no está verificado, no se usa para recomendar.</p>
        </div>
      </aside>

      <section className="content">
        <header className="hero">
          <div>
            <p className="eyebrow">v0.1 · plataforma general de fútbol</p>
            <h1>Decisiones futbolísticas con datos, IA y valor esperado.</h1>
            <p>
              Dashboard base para analizar partidos, detectar value bets y separar datos
              confirmados de estimaciones. El Mundial 2026 será un módulo destacado,
              no el centro único de la app.
            </p>
          </div>

          <div className="coach-card">
            <Brain size={28} />
            <span>IA Coach</span>
            <strong>“Hoy priorizaría remates y córners antes que 1X2.”</strong>
            <small>Respuesta demo basada en señales simuladas.</small>
          </div>
        </header>

        <section className="metrics">
          <MetricCard label="Partidos analizados" value="128" note="demo" />
          <MetricCard label="Value Bets" value="14" note="detectadas" />
          <MetricCard label="Score medio" value="83" note="top picks" />
          <MetricCard label="Competiciones" value="6" note="estructura lista" />
        </section>

        <section className="section-grid">
          <div className="panel large">
            <div className="panel-title">
              <div>
                <span>Partidos destacados</span>
                <h2>Lecturas IA de hoy</h2>
              </div>
              <Trophy size={22} />
            </div>

            <div className="match-list">
              {featuredMatches.map((match) => (
                <MatchCard key={`${match.home}-${match.away}`} {...match} />
              ))}
            </div>
          </div>

          <div className="panel">
            <div className="panel-title">
              <div>
                <span>Value</span>
                <h2>Mejores cuotas</h2>
              </div>
              <Diamond size={22} />
            </div>

            <div className="value-list">
              {valueBets.map((bet) => (
                <ValueBetCard key={bet.line} {...bet} />
              ))}
            </div>
          </div>
        </section>

        <section className="section-grid bottom">
          <div className="panel">
            <div className="panel-title">
              <div>
                <span>Módulos</span>
                <h2>Competiciones</h2>
              </div>
            </div>

            <div className="competition-grid">
              {competitions.map((item) => (
                <CompetitionCard key={item.name} {...item} />
              ))}
            </div>
          </div>

          <div className="panel">
            <div className="panel-title">
              <div>
                <span>Control de fiabilidad</span>
                <h2>Alertas</h2>
              </div>
              <Bell size={22} />
            </div>

            <ul className="alerts">
              {alerts.map((alert) => (
                <li key={alert}>{alert}</li>
              ))}
            </ul>

            <div className="method">
              <h3>Próximo sprint</h3>
              <p>
                Añadiremos pantalla de partido, radar IA, mercados recomendados,
                mercados descartados y estructura para conectar APIs reales.
              </p>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
