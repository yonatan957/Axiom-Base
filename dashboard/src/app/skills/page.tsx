import Link from 'next/link';
import { getSkills } from '@/lib/agency';

export const metadata = {
  title: 'Skills Library — DevSwarm HQ',
  description: 'Browse all skills and runbooks available to DevSwarm agents.',
};

export default function SkillsPage() {
  const skills = getSkills();

  return (
    <div style={{ paddingBottom: '56px' }}>
      <div className="page-header">
        <div className="page-breadcrumb">
          <Link href="/">Command Center</Link>
          <span>/</span>
          <span>Skills</span>
        </div>
        <h1 className="page-title">
          Skills <span className="page-title-accent">Library</span>
        </h1>
        <p className="page-subtitle">
          {skills.length} runbooks · Standard operating procedures for the agency workforce
        </p>
      </div>

      <div className="entity-grid">
        {skills.map(skill => (
          <Link
            key={skill.name}
            href={`/skills/${skill.name}`}
            className="entity-card"
            style={{ borderColor: `${skill.color}20` }}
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
                  Skill / Runbook
                </div>
              </div>
            </div>

            <div className="entity-goal">{skill.purpose}</div>

            {skill.procedures.length > 0 && (
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {skill.procedures.length} procedures defined
              </div>
            )}

            {skill.usedByAgents.length > 0 && (
              <div className="entity-skills">
                <span style={{ fontSize: 11, color: 'var(--text-muted)', marginRight: 4 }}>Used by:</span>
                {skill.usedByAgents.map(a => (
                  <span key={a} className="skill-pill agent-ref">{a.replace(/_/g, ' ')}</span>
                ))}
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
