import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getSkill, getSkills, getAgent } from '@/lib/agency';
import { MarkdownViewer } from '@/components/MarkdownViewer';

interface SkillPageProps {
  params: Promise<{ name: string }>;
}

export async function generateStaticParams() {
  return getSkills().map(s => ({ name: s.name }));
}

export async function generateMetadata({ params }: SkillPageProps) {
  const { name } = await params;
  const skill = getSkill(name);
  return {
    title: skill ? `${skill.title} Skill — DevSwarm HQ` : 'Skill Not Found',
    description: skill?.purpose,
  };
}

export default async function SkillDetailPage({ params }: SkillPageProps) {
  const { name } = await params;
  const skill = getSkill(name);
  if (!skill) notFound();

  const agentsUsing = skill.usedByAgents.map(a => getAgent(a)).filter(Boolean);

  return (
    <div style={{ paddingBottom: '56px' }}>
      <div className="page-breadcrumb">
        <Link href="/">Command Center</Link>
        <span>/</span>
        <Link href="/skills">Skills</Link>
        <span>/</span>
        <span>{skill.title}</span>
      </div>

      {/* Hero */}
      <div style={{
        background: `linear-gradient(135deg, ${skill.color}08 0%, transparent 60%)`,
        border: `1px solid ${skill.color}20`,
        borderRadius: 'var(--radius-lg)',
        padding: '32px',
        marginBottom: '28px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '24px',
      }}>
        <div style={{ fontSize: 56, lineHeight: 1 }}>{skill.emoji}</div>
        <div style={{ flex: 1 }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 10,
            color: skill.color, letterSpacing: '0.15em',
            textTransform: 'uppercase', marginBottom: 6,
          }}>
            Skill / Runbook
          </div>
          <h1 style={{
            fontFamily: 'var(--font-mono)', fontSize: 30, fontWeight: 700,
            color: 'var(--text-primary)', marginBottom: 10,
          }}>
            {skill.title}
          </h1>
          <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: 600 }}>
            {skill.purpose}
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
                .antigravitycli/skills/{skill.name}/skill.md
              </div>
            </div>
            <div className="terminal-body">
              <MarkdownViewer content={skill.rawContent} />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Procedures summary */}
          {skill.procedures.length > 0 && (
            <div className="card" style={{ padding: '20px' }}>
              <div className="section-title" style={{ marginBottom: '14px' }}>
                📋 Procedures
              </div>
              <ul style={{ paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {skill.procedures.slice(0, 6).map((p, i) => (
                  <li key={i} style={{ display: 'flex', gap: 10, fontSize: 12, color: 'var(--text-secondary)' }}>
                    <span style={{ color: skill.color, fontFamily: 'var(--font-mono)', fontSize: 10, marginTop: 2, fontWeight: 600 }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span dangerouslySetInnerHTML={{ __html: p.replace(/\*\*(.+?)\*\*/g, '<strong style="color:var(--text-primary)">$1</strong>') }} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Agents using this skill */}
          {agentsUsing.length > 0 && (
            <div className="card" style={{ padding: '20px' }}>
              <div className="section-title" style={{ marginBottom: '14px' }}>
                👥 Used By Agents
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {agentsUsing.map(agent => agent && (
                  <Link
                    key={agent.name}
                    href={`/agents/${agent.name}`}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '10px 12px', borderRadius: 'var(--radius-sm)',
                      background: `${agent.color}08`, border: `1px solid ${agent.color}18`,
                      transition: 'all var(--transition)',
                    }}
                  >
                    <span style={{ fontSize: 18 }}>{agent.emoji}</span>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, fontFamily: 'var(--font-mono)', color: agent.color }}>
                        {agent.title}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                        {agent.goal.slice(0, 50)}...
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
