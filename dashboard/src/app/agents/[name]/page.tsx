import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAgent, getAgents, getSkill } from '@/lib/agency';
import { MarkdownViewer } from '@/components/MarkdownViewer';

interface AgentPageProps {
  params: Promise<{ name: string }>;
}

export async function generateStaticParams() {
  return getAgents().map(a => ({ name: a.name }));
}

export async function generateMetadata({ params }: AgentPageProps) {
  const { name } = await params;
  const agent = getAgent(name);
  return {
    title: agent ? `${agent.title} Agent — DevSwarm HQ` : 'Agent Not Found',
    description: agent?.goal,
  };
}

export default async function AgentDetailPage({ params }: AgentPageProps) {
  const { name } = await params;
  const agent = getAgent(name);
  if (!agent) notFound();

  const linkedSkills = agent.allowedSkills.map(sk => getSkill(sk)).filter(Boolean);

  return (
    <div style={{ paddingBottom: '56px' }}>
      {/* Breadcrumb */}
      <div className="page-breadcrumb">
        <Link href="/">Command Center</Link>
        <span>/</span>
        <Link href="/agents">Agents</Link>
        <span>/</span>
        <span>{agent.title}</span>
      </div>

      {/* Hero */}
      <div style={{
        background: `linear-gradient(135deg, ${agent.color}08 0%, transparent 60%)`,
        border: `1px solid ${agent.color}20`,
        borderRadius: 'var(--radius-lg)',
        padding: '32px',
        marginBottom: '28px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '24px',
      }}>
        <div style={{ fontSize: 56, lineHeight: 1 }}>{agent.emoji}</div>
        <div style={{ flex: 1 }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 10,
            color: agent.color, letterSpacing: '0.15em',
            textTransform: 'uppercase', marginBottom: 6,
          }}>
            AI Agent
          </div>
          <h1 style={{
            fontFamily: 'var(--font-mono)', fontSize: 30, fontWeight: 700,
            color: 'var(--text-primary)', marginBottom: 10,
          }}>
            {agent.title}
          </h1>
          <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: 600 }}>
            {agent.goal}
          </p>
        </div>
      </div>

      <div className="detail-layout">
        {/* Main: Markdown */}
        <div>
          <div className="terminal">
            <div className="terminal-header">
              <div className="terminal-dots">
                <div className="terminal-dot red" />
                <div className="terminal-dot yellow" />
                <div className="terminal-dot green" />
              </div>
              <div className="terminal-title">
                .antigravitycli/agents/{agent.name}/agent.md
              </div>
            </div>
            <div className="terminal-body">
              <MarkdownViewer content={agent.rawContent} />
            </div>
          </div>
        </div>

        {/* Sidebar: Skills & Responsibilities */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Responsibilities */}
          <div className="card" style={{ padding: '20px' }}>
            <div className="section-title" style={{ marginBottom: '14px' }}>
              📋 Responsibilities
            </div>
            <ul style={{ paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {agent.responsibilities.map((r, i) => (
                <li key={i} style={{ display: 'flex', gap: 10, fontSize: 13, color: 'var(--text-secondary)' }}>
                  <span style={{ color: agent.color, fontFamily: 'var(--font-mono)', marginTop: 1 }}>→</span>
                  <span dangerouslySetInnerHTML={{ __html: r.replace(/\*\*(.+?)\*\*/g, '<strong style="color:var(--text-primary)">$1</strong>') }} />
                </li>
              ))}
            </ul>
          </div>

          {/* Allowed Skills */}
          {linkedSkills.length > 0 && (
            <div className="card" style={{ padding: '20px' }}>
              <div className="section-title" style={{ marginBottom: '14px' }}>
                🧰 Allowed Skills
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {linkedSkills.map(skill => skill && (
                  <Link
                    key={skill.name}
                    href={`/skills/${skill.name}`}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '10px 12px', borderRadius: 'var(--radius-sm)',
                      background: `${skill.color}08`, border: `1px solid ${skill.color}18`,
                      transition: 'all var(--transition)',
                    }}
                  >
                    <span style={{ fontSize: 18 }}>{skill.emoji}</span>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, fontFamily: 'var(--font-mono)', color: skill.color }}>
                        {skill.title}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                        {skill.purpose.slice(0, 50)}...
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
