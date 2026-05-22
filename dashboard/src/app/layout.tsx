import type { Metadata } from 'next';
import './globals.css';
import { Sidebar } from '@/components/Sidebar';
import { Ticker } from '@/components/Ticker';
import { getAgents, getSkills, getProjects } from '@/lib/agency';

export const metadata: Metadata = {
  title: 'DevSwarm HQ — AI Agency Command Center',
  description:
    'Visual command center for the DevSwarm meta-agency. Browse agents, skills, projects, and dispatch missions.',
  keywords: ['devswarm', 'ai agents', 'command center', 'agency', 'antigravity'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const agents   = getAgents();
  const skills   = getSkills();
  const projects = getProjects();

  return (
    <html lang="en">
      <body>
        {/* Background layers */}
        <div className="bg-grid" />
        <div className="bg-glow-1" />
        <div className="bg-glow-2" />

        <div className="app-shell">
          <Sidebar
            agentCount={agents.length}
            skillCount={skills.length}
            projectCount={projects.length}
          />
          <main className="main-content">
            {children}
          </main>
        </div>

        <Ticker agents={agents} skills={skills} />
      </body>
    </html>
  );
}
