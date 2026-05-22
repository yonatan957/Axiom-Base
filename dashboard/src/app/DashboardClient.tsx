'use client';

import Link from 'next/link';
import type { Project } from '@/types/agency';

interface DashboardClientProps {
  projects: Project[];
}

export function DashboardClient({ projects }: DashboardClientProps) {
  if (projects.length === 0) return null;

  return (
    <>
      <div className="divider" style={{ margin: '32px 0' }} />
      <div className="section-title">📁 Projects Under Management</div>
      <div className="entity-grid">
        {projects.map(project => (
          <Link
            key={project.name}
            href={`/projects`}
            className="entity-card"
            style={{ borderColor: 'rgba(139,92,246,0.15)' }}
          >
            <div className="entity-card-header">
              <div className="entity-emoji">📁</div>
              <div>
                <div className="entity-title">{project.name}</div>
                <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
                  {project.hasGit && <span className="badge badge-green">git</span>}
                  {project.hasDocker && <span className="badge badge-cyan">docker</span>}
                </div>
              </div>
            </div>
            <div className="entity-goal">{project.description}</div>
            <div className="entity-skills">
              {project.techStack.slice(0, 4).map(t => (
                <span key={t} className="skill-pill agent-ref">{t}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
