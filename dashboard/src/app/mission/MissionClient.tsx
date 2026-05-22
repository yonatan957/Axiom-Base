'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import type { Agent } from '@/types/agency';

interface MissionClientProps {
  agents: Agent[];
}

interface TerminalLine {
  type: 'prompt' | 'cmd' | 'output' | 'agent' | 'error' | 'system';
  text: string;
}

// Keyword → agent routing logic
const ROUTING_RULES: Record<string, string[]> = {
  architect:   ['design', 'architecture', 'system', 'plan', 'stack', 'scaffold', 'structure', 'tech', 'diagram'],
  developer:   ['code', 'implement', 'build', 'write', 'feature', 'function', 'backend', 'frontend', 'bug', 'fix', 'test'],
  reviewer:    ['review', 'inspect', 'check', 'qa', 'quality', 'approve', 'audit', 'feedback', 'lint', 'coverage'],
  deployer:    ['deploy', 'docker', 'kubernetes', 'k8s', 'pipeline', 'container', 'ci', 'cd', 'production', 'infra', 'server'],
  ai_engineer: ['llm', 'ai', 'ml', 'model', 'prompt', 'rag', 'vector', 'embedding', 'gpt', 'openai', 'gemini', 'langchain'],
  toolmaker:   ['tool', 'agent', 'skill', 'create agent', 'new skill', 'meta', 'extend', 'agency', 'automate'],
};

function routeMission(input: string): string {
  const lower = input.toLowerCase();
  const scores: Record<string, number> = {};

  for (const [agentName, keywords] of Object.entries(ROUTING_RULES)) {
    scores[agentName] = keywords.filter(kw => lower.includes(kw)).length;
  }

  const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  return best[1] > 0 ? best[0] : 'architect'; // default to architect
}

const BOOT_SEQUENCE: TerminalLine[] = [
  { type: 'system', text: '⬡ DEVSWARM COMMAND TERMINAL v1.0.0' },
  { type: 'system', text: 'Connecting to agency control plane...' },
  { type: 'system', text: '✓ All 6 agents online · 7 skills loaded' },
  { type: 'system', text: '' },
  { type: 'output', text: 'Type your mission below. The system will route it to the best agent.' },
  { type: 'output', text: 'Examples: "design a REST API", "deploy to Docker", "build a RAG pipeline"' },
  { type: 'output', text: '' },
];

export function MissionClient({ agents }: MissionClientProps) {
  const [lines, setLines] = useState<TerminalLine[]>(BOOT_SEQUENCE);
  const [input, setInput] = useState('');
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const simulateTyping = (newLines: TerminalLine[], delay = 80) => {
    setIsTyping(true);
    newLines.forEach((line, i) => {
      setTimeout(() => {
        setLines(prev => [...prev, line]);
        if (i === newLines.length - 1) setIsTyping(false);
      }, i * delay);
    });
  };

  const handleSubmit = () => {
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;

    setHistory(prev => [trimmed, ...prev.slice(0, 19)]);
    setHistIdx(-1);
    setInput('');

    // Echo the command
    setLines(prev => [...prev, { type: 'prompt', text: '$ ' }, { type: 'cmd', text: trimmed }]);

    // Route to agent
    const agentName = routeMission(trimmed);
    const agent = agents.find(a => a.name === agentName) ?? agents[0];

    const responseLines: TerminalLine[] = [
      { type: 'output', text: '' },
      { type: 'system', text: `Analyzing mission: "${trimmed}"` },
      { type: 'system', text: `Running routing algorithm across ${agents.length} agents...` },
      { type: 'system', text: `✓ Match found with confidence` },
      { type: 'output', text: '' },
      { type: 'agent', text: `▶ ROUTING TO: ${agent.emoji} ${agent.title.toUpperCase()}` },
      { type: 'output', text: '' },
      { type: 'output', text: `Goal: ${agent.goal}` },
      { type: 'output', text: '' },
      { type: 'output', text: 'Responsibilities:' },
      ...agent.responsibilities.slice(0, 4).map(r => ({
        type: 'output' as const,
        text: `  → ${r.replace(/\*\*(.+?)\*\*/g, '$1')}`,
      })),
      { type: 'output', text: '' },
      { type: 'output', text: `Skills: ${agent.allowedSkills.join(' · ')}` },
      { type: 'output', text: '' },
      { type: 'system', text: `✓ Mission dispatched. Agent ${agent.title} is on standby.` },
      { type: 'output', text: '' },
    ];

    simulateTyping(responseLines, 60);
    setSelectedAgent(agent);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const newIdx = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(newIdx);
      setInput(history[newIdx] ?? '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const newIdx = Math.max(histIdx - 1, -1);
      setHistIdx(newIdx);
      setInput(newIdx === -1 ? '' : history[newIdx]);
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, alignItems: 'start' }}>
      {/* Terminal */}
      <div>
        <div
          className="terminal"
          style={{ minHeight: 500, cursor: 'text' }}
          onClick={() => inputRef.current?.focus()}
          id="mission-terminal"
        >
          <div className="terminal-header">
            <div className="terminal-dots">
              <div className="terminal-dot red" />
              <div className="terminal-dot yellow" />
              <div className="terminal-dot green" />
            </div>
            <div className="terminal-title">devswarm-hq :: mission-dispatcher</div>
          </div>

          <div className="terminal-body" style={{ minHeight: 400 }}>
            {lines.map((line, i) => {
              let color = 'var(--text-secondary)';
              if (line.type === 'prompt') color = 'var(--green)';
              if (line.type === 'cmd') color = 'var(--cyan)';
              if (line.type === 'agent') color = 'var(--amber)';
              if (line.type === 'system') color = 'var(--violet)';
              if (line.type === 'error') color = 'var(--red)';

              return (
                <div key={i} style={{ color, fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 1.6 }}>
                  {line.type === 'prompt' ? (
                    <span style={{ color: 'var(--green)' }}>devswarm@hq ~ </span>
                  ) : null}
                  {line.text}
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>

          {/* Input line */}
          <div className="mission-input-wrapper">
            <span style={{ color: 'var(--green)', fontFamily: 'var(--font-mono)', fontSize: 13, whiteSpace: 'nowrap' }}>
              devswarm@hq ~
            </span>
            <span style={{ color: 'var(--cyan)', fontFamily: 'var(--font-mono)', fontSize: 13 }}> $ </span>
            <input
              ref={inputRef}
              className="mission-input"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="describe your mission..."
              disabled={isTyping}
              autoFocus
              id="mission-input"
              aria-label="Mission input"
            />
            {!isTyping && <span className="terminal-cursor" />}
          </div>
        </div>

        <div style={{ marginTop: 12, fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
          Press ENTER to dispatch · ↑↓ for history
        </div>
      </div>

      {/* Agent panel */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {selectedAgent ? (
          <div className="card" style={{ padding: '24px', borderColor: `${selectedAgent.color}20` }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 10, color: selectedAgent.color,
              letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12,
            }}>
              ▶ Dispatched Agent
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <span style={{ fontSize: 36 }}>{selectedAgent.emoji}</span>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
                  {selectedAgent.title}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                  {selectedAgent.allowedSkills.length} skills available
                </div>
              </div>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 16 }}>
              {selectedAgent.goal}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
              {selectedAgent.allowedSkills.map(sk => (
                <span key={sk} className="skill-pill">{sk.replace(/_/g, ' ')}</span>
              ))}
            </div>
            <Link
              href={`/agents/${selectedAgent.name}`}
              style={{
                display: 'block', textAlign: 'center', padding: '10px 14px',
                borderRadius: 'var(--radius-sm)', fontSize: 12, fontFamily: 'var(--font-mono)',
                background: `${selectedAgent.color}12`, border: `1px solid ${selectedAgent.color}25`,
                color: selectedAgent.color, transition: 'all var(--transition)',
              }}
            >
              View Full Profile →
            </Link>
          </div>
        ) : (
          <div className="card" style={{ padding: '24px', textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>🎯</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Type a mission in the terminal to see which agent gets dispatched
            </div>
          </div>
        )}

        {/* Quick missions */}
        <div className="card" style={{ padding: '20px' }}>
          <div className="section-title" style={{ marginBottom: '12px' }}>Quick Missions</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              'Design a microservices architecture',
              'Implement a React dashboard component',
              'Review the authentication code',
              'Deploy to Kubernetes with ArgoCD',
              'Build a RAG pipeline with Gemini',
              'Create a new code-review agent',
            ].map(mission => (
              <button
                key={mission}
                onClick={() => {
                  setInput(mission);
                  inputRef.current?.focus();
                }}
                style={{
                  textAlign: 'left', padding: '8px 12px',
                  borderRadius: 'var(--radius-sm)', fontSize: 12,
                  color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)',
                  background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                  transition: 'all var(--transition)', cursor: 'pointer',
                }}
              >
                → {mission}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
