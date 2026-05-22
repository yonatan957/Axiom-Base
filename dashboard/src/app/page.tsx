import Link from 'next/link';
import { getAgents, getSkills, getProjects } from '@/lib/agency';
import { DashboardClient } from './DashboardClient';

export default function HomePage() {
  const agents   = getAgents();
  const skills   = getSkills();
  const projects = getProjects();

  return (
    <div style={{ paddingBottom: '56px' }}>
      {/* Header */}
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>
              ⬡ DEVSWARM COMMAND CENTER
            </div>
            <h1 className="page-title">
              Mission <span className="page-title-accent">Control</span>
            </h1>
            <p className="page-subtitle">
              {agents.length} active agents · {skills.length} skills in library · {projects.length} projects under management
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Link href="/mission" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '10px 18px', borderRadius: 'var(--radius-sm)',
              background: 'var(--cyan-dim)', border: '1px solid rgba(0,212,255,0.3)',
              color: 'var(--cyan)', fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600,
              transition: 'all var(--transition)',
            }}>
              🎯 Dispatch Mission
            </Link>
            <Link href="/graph" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '10px 18px', borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', fontSize: 13,
              transition: 'all var(--transition)',
            }}>
              🕸️ View Graph
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-bar">
        <div className="stat-card">
          <div className="stat-number">{agents.length}</div>
          <div className="stat-label">Active Agents</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{skills.length}</div>
          <div className="stat-label">Skills Library</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{projects.length}</div>
          <div className="stat-label">Projects</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{agents.reduce((acc, a) => acc + a.allowedSkills.length, 0)}</div>
          <div className="stat-label">Skill Assignments</div>
        </div>
      </div>

      {/* Agent roster section */}
      <div className="section-title">⬡ Agent Roster</div>
      <div className="entity-grid">
        {agents.map(agent => (
          <Link
            key={agent.name}
            href={`/agents/${agent.name}`}
            className="entity-card"
            style={{ borderColor: `${agent.color}18` }}
          >
            <div className="entity-card-header">
              <div className="entity-emoji">{agent.emoji}</div>
              <div>
                <div className="entity-title">{agent.title}</div>
                <div className="entity-type-badge" style={{
                  background: `${agent.color}12`,
                  border: `1px solid ${agent.color}25`,
                  color: agent.color,
                }}>
                  Agent
                </div>
              </div>
            </div>
            <div className="entity-goal">{agent.goal}</div>
            <div className="entity-skills">
              {agent.allowedSkills.map(sk => (
                <span key={sk} className="skill-pill">{sk.replace(/_/g, ' ')}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      <div className="divider" style={{ margin: '32px 0' }} />

      {/* Skills section */}
      <div className="section-title">📚 Skills Library</div>
      <div className="entity-grid">
        {skills.map(skill => (
          <Link
            key={skill.name}
            href={`/skills/${skill.name}`}
            className="entity-card"
            style={{ borderColor: `${skill.color}18` }}
          >
            <div className="entity-card-header">
              <div className="entity-emoji">{skill.emoji}</div>
              <div>
                <div className="entity-title">{skill.title}</div>
                <div className="entity-type-badge" style={{
                  background: `${skill.color}12`,
                  border: `1px solid ${skill.color}25`,
                  color: skill.color,
                }}>
                  Skill
                </div>
              </div>
            </div>
            <div className="entity-goal">{skill.purpose}</div>
            <div className="entity-skills">
              {skill.usedByAgents.map(a => (
                <span key={a} className="skill-pill agent-ref">{a.replace(/_/g, ' ')}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      <DashboardClient projects={projects} />
    </div>
  );
}
