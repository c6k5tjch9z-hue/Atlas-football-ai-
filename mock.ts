export const competitions = [
  { name: "Mundial 2026", tag: "Especial", icon: "🌍", status: "Activo" },
  { name: "LaLiga", tag: "España", icon: "🇪🇸", status: "Próximamente" },
  { name: "Champions League", tag: "Europa", icon: "🏆", status: "Próximamente" },
  { name: "Premier League", tag: "Inglaterra", icon: "🏴", status: "Próximamente" },
  { name: "Serie A", tag: "Italia", icon: "🇮🇹", status: "Próximamente" },
  { name: "Bundesliga", tag: "Alemania", icon: "🇩🇪", status: "Próximamente" },
];

export const featuredMatches = [
  {
    home: "España",
    away: "Austria",
    competition: "Mundial 2026",
    time: "21:00",
    aiScore: 91,
    bestBet: "España +10.5 remates",
    confidence: 89,
    value: "+12.4%",
    risk: "Medio-bajo",
  },
  {
    home: "Francia",
    away: "Paraguay",
    competition: "Mundial 2026",
    time: "23:00",
    aiScore: 88,
    bestBet: "Francia +5.5 córners",
    confidence: 85,
    value: "+9.1%",
    risk: "Medio",
  },
  {
    home: "Brasil",
    away: "Noruega",
    competition: "Mundial 2026",
    time: "22:00",
    aiScore: 84,
    bestBet: "Brasil gana o empate",
    confidence: 82,
    value: "+6.8%",
    risk: "Bajo",
  },
];

export const valueBets = [
  {
    market: "Remates",
    line: "España +10.5 remates",
    fairOdds: 1.55,
    bestOdds: 1.74,
    value: "+12.4%",
    score: 91,
  },
  {
    market: "Córners",
    line: "Francia +5.5 córners",
    fairOdds: 1.62,
    bestOdds: 1.77,
    value: "+9.1%",
    score: 88,
  },
  {
    market: "Doble oportunidad",
    line: "Brasil o empate",
    fairOdds: 1.28,
    bestOdds: 1.37,
    value: "+7.0%",
    score: 84,
  },
];

export const alerts = [
  "Modo demo: los datos están simulados para construir la interfaz.",
  "Las recomendaciones reales solo aparecerán cuando conectemos APIs verificadas.",
  "El sistema nunca debe mostrar como real una estadística que no esté contrastada.",
];
