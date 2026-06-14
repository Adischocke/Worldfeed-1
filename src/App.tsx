import React, { useState } from "react";
import "./App.css";

const posts = [
  {
    type: "FINANZEN",
    emoji: "📉",
    title: "Warum fällt Bitcoin plötzlich?",
    short:
      "Bitcoin fällt oft, wenn Anleger Angst vor Risiko bekommen. Dann verkaufen viele gleichzeitig – und der Kurs rutscht schnell ab.",
    points: [
      "Zinsen und Regulierung beeinflussen Krypto stark.",
      "Große Investoren bewegen den Markt.",
      "Viele Kleinanleger reagieren emotional."
    ],
    more:
      "Bitcoin ist nicht nur Technologie, sondern auch Psychologie. Wenn Unsicherheit steigt, verkaufen Anleger oft riskante Anlagen zuerst. Deshalb reagiert Bitcoin stark auf Nachrichten, Zinsen, Politik und Marktstimmung.",
    color: "orange"
  },
  {
    type: "WELTGESCHEHEN",
    emoji: "🌍",
    title: "Warum sind Kriege so schwer zu lösen?",
    short:
      "Weil es selten nur um ein aktuelles Ereignis geht. Meistens treffen Geschichte, Macht, Religion, Gebiete und internationale Interessen aufeinander.",
    points: [
      "Viele Seiten haben unterschiedliche Interessen.",
      "Vergangenheit spielt oft eine große Rolle.",
      "Andere Staaten beeinflussen Konflikte mit."
    ],
    more:
      "Konflikte entstehen selten aus einem einzigen Grund. Oft vermischen sich alte Wunden, politische Macht, wirtschaftliche Interessen und Sicherheitsfragen. Deshalb reichen einfache Lösungen meistens nicht aus.",
    color: "blue"
  },
  {
    type: "PHYSIK",
    emoji: "🐱",
    title: "Schrödingers Katze einfach erklärt",
    short:
      "Eine Katze ist in einer Box gleichzeitig lebendig und tot – bis jemand nachschaut. Klingt absurd, zeigt aber ein echtes Problem der Quantenphysik.",
    points: [
      "Teilchen können mehrere Zustände gleichzeitig haben.",
      "Erst die Messung entscheidet das Ergebnis.",
      "Das Experiment zeigt, wie seltsam Quantenphysik ist."
    ],
    more:
      "Schrödinger wollte zeigen, wie verrückt Quantenmechanik wirkt, wenn man sie auf große Dinge überträgt. In der Quantenwelt geht es oft nicht um feste Zustände, sondern um Wahrscheinlichkeiten.",
    color: "purple"
  },
  {
    type: "PSYCHOLOGIE",
    emoji: "🧠",
    title: "Warum scrollen wir endlos weiter?",
    short:
      "Weil unser Gehirn auf Überraschung reagiert. Jeder neue Swipe könnte etwas Interessantes bringen – genau das hält uns fest.",
    points: [
      "Unvorhersehbare Belohnung macht süchtig.",
      "Kurze Inhalte brauchen kaum Anstrengung.",
      "Das Gehirn liebt schnelle Reize."
    ],
    more:
      "Social Media funktioniert, weil nicht jedes Video gut ist. Genau diese Unsicherheit macht den nächsten Swipe spannend. Dein Gehirn hofft immer: Vielleicht kommt jetzt etwas Besseres.",
    color: "green"
  },
  {
    type: "GESCHICHTE",
    emoji: "⚔️",
    title: "Warum war Napoleon so erfolgreich?",
    short:
      "Napoleon gewann nicht nur wegen Stärke, sondern weil er schneller dachte, schneller marschierte und seine Gegner taktisch überforderte.",
    points: [
      "Er bewegte Armeen extrem schnell.",
      "Er griff oft überraschend an.",
      "Er verband Krieg mit politischer Macht."
    ],
    more:
      "Napoleon war gefährlich, weil er Organisation, Tempo und Strategie kombinierte. Seine Gegner waren oft langsamer und schwerfälliger. Dadurch konnte er kleinere Vorteile in große Siege verwandeln.",
    color: "red"
  },
  {
    type: "KI",
    emoji: "🤖",
    title: "Was ist Agentic AI?",
    short:
      "Agentic AI bedeutet: KI antwortet nicht nur, sondern plant Schritte und führt Aufgaben selbstständig aus.",
    points: [
      "Sie kann Ziele in Teilaufgaben zerlegen.",
      "Sie kann Tools und Daten nutzen.",
      "Sie könnte Büroarbeit stark verändern."
    ],
    more:
      "Normale Chatbots reagieren auf Fragen. Agentische KI kann Aufgaben eigenständiger bearbeiten: planen, recherchieren, prüfen und Ergebnisse verbessern. Genau deshalb ist das ein wichtiger Zukunftstrend.",
    color: "dark"
  }
];

export default function App() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);

  const post = posts[index];

  const next = () => {
    setOpen(false);
    setIndex((index + 1) % posts.length);
  };

  const prev = () => {
    setOpen(false);
    setIndex((index - 1 + posts.length) % posts.length);
  };

  return (
    <div className="app">
      <div className={`screen ${post.color}`}>
        <div className="top">
          <div>
            <h2>WorldFeed</h2>
            <p>Swipe dich schlauer</p>
          </div>
          <span>🔎</span>
        </div>

        <main>
          <div className="label">{post.type}</div>
          <div className="emoji">{post.emoji}</div>

          <h1>{post.title}</h1>
          <p className="short">{post.short}</p>

          <div className="points">
            {post.points.map((p, i) => (
              <div className="point" key={i}>
                <b>{i + 1}</b>
                <span>{p}</span>
              </div>
            ))}
          </div>

          <button className="moreBtn" onClick={() => setOpen(true)}>
            Mehr dazu lesen
          </button>
        </main>

        <div className="buttons">
          <button onClick={prev}>↑</button>
          <button onClick={next}>↓</button>
        </div>

        <div className="side">
          <button>🔖</button>
          <button>↗️</button>
          <button>💬</button>
        </div>

        {open && (
          <div className="modal">
            <button className="close" onClick={() => setOpen(false)}>×</button>
            <p className="label darkLabel">{post.type}</p>
            <h3>{post.title}</h3>
            <p>{post.more}</p>
            <div className="source">
              In der echten Version stehen hier Quellen, Datum und Vertrauensscore.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
