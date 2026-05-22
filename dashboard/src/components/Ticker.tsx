'use client';

import type { Agent, Skill } from '@/types/agency';

interface TickerProps {
  agents: Agent[];
  skills: Skill[];
}

export function Ticker({ agents, skills }: TickerProps) {
  const items = [
    ...agents.map(a => `${a.emoji} ${a.title} — ${a.goal.slice(0, 60)}...`),
    ...skills.map(s => `${s.emoji} SKILL: ${s.title} — ${s.purpose.slice(0, 50)}...`),
  ];

  // Duplicate for seamless loop
  const doubled = [...items, ...items];

  return (
    <div className="ticker-wrapper" aria-hidden="true">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span key={i} className="ticker-item">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
