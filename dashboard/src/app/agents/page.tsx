import Link from 'next/link';
import { getAgents } from '@/lib/agency';

export const metadata = {
  title: 'Agents — DevSwarm HQ',
  description: 'Browse all specialized AI agents in the DevSwarm agency.',
};

export default function AgentsPage() {
  const agents = getAgents();

  return (
    <div style={{ paddingBottom: '56px' }}>
      <div className="page-header">
        <div className="page-breadcrumb">
          <Link href="/">Command Center</Link>
          <span>/</span>
          <span>Agents</span>
        </div>
        <h1 className="page-title">
          Agent <span className="page-title-accent">Roster</span>
        </h1>
        <p className="page-subtitle">
          {agents.length} specialized agents · Click any agent to view full profile and responsibilities
        </p>
      </div>

      <div className="entity-grid">
        {agents.map(agent => (
          <Link
            key={agent.name}
            href={`/agents/${agent.name}`}
            className="entity-card"
            style={{ borderColor: `${agent.color}20` }}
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

            {agent.responsibilities.length > 0 && (
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                {agent.responsibilities.length} responsibilities
              </div>
            )}

            <div className="entity-skills">
              {agent.allowedSkills.map(sk => (
                <span key={sk} className="skill-pill">{sk.replace(/_/g, ' ')}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
