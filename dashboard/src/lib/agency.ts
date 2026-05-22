import fs from 'fs';
import path from 'path';
import {
  Agent,
  Skill,
  Project,
  GraphData,
  GraphNode,
  GraphLink,
  AGENT_META,
  SKILL_META,
} from '@/types/agency';

// ─── Path resolution ──────────────────────────────────────────────────────────
// This app lives at: <root>/dashboard/
// The agency control plane is at: <root>/.antigravitycli/
const PROJECT_ROOT = path.resolve(process.cwd(), '..');
const AGENCY_ROOT = path.join(PROJECT_ROOT, '.antigravitycli');
const AGENTS_DIR = path.join(AGENCY_ROOT, 'agents');
const SKILLS_DIR = path.join(AGENCY_ROOT, 'skills');
const PROJECTS_DIR = path.join(PROJECT_ROOT, 'projects');

// ─── Markdown parsers ─────────────────────────────────────────────────────────

function extractSection(content: string, heading: string): string {
  const regex = new RegExp(`##\\s+${heading}\\n([\\s\\S]*?)(?=\\n##\\s+|$)`);
  const match = content.match(regex);
  return match ? match[1].trim() : '';
}

function extractBullets(section: string): string[] {
  return section
    .split('\n')
    .filter(l => l.trim().startsWith('-'))
    .map(l => l.replace(/^[-*]\s+/, '').trim())
    .filter(Boolean);
}

function extractSkillRefs(content: string): string[] {
  const matches = content.matchAll(/skills\/([^/]+)\/skill\.md/g);
  return [...matches].map(m => m[1]);
}

// ─── Agent loader ─────────────────────────────────────────────────────────────

export function getAgents(): Agent[] {
  if (!fs.existsSync(AGENTS_DIR)) return [];

  const agentNames = fs.readdirSync(AGENTS_DIR).filter(n =>
    fs.statSync(path.join(AGENTS_DIR, n)).isDirectory()
  );

  return agentNames.map(name => {
    const filePath = path.join(AGENTS_DIR, name, 'agent.md');
    const content = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf-8') : '';

    const meta = AGENT_META[name] ?? { emoji: '🤖', color: '#00d4ff' };

    const goalSection = extractSection(content, '🎯 Goal');
    const respSection = extractSection(content, '📋 Responsibilities');
    const behavSection = extractSection(content, '🧠 Behavior.*?Constraints');
    const outputSection = extractSection(content, '📤 Output Format');
    const skillsSection = extractSection(content, '🧰 Allowed Skills');

    return {
      name,
      title: name.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
      goal: goalSection || 'No goal defined.',
      responsibilities: extractBullets(respSection),
      allowedSkills: extractSkillRefs(content),
      behavior: behavSection || '',
      outputFormat: outputSection || '',
      rawContent: content,
      emoji: meta.emoji,
      color: meta.color,
    } satisfies Agent;
  });
}

export function getAgent(name: string): Agent | null {
  return getAgents().find(a => a.name === name) ?? null;
}

// ─── Skill loader ─────────────────────────────────────────────────────────────

export function getSkills(): Skill[] {
  if (!fs.existsSync(SKILLS_DIR)) return [];

  const skillNames = fs.readdirSync(SKILLS_DIR).filter(n =>
    fs.statSync(path.join(SKILLS_DIR, n)).isDirectory()
  );

  const agents = getAgents();

  return skillNames.map(name => {
    const filePath = path.join(SKILLS_DIR, name, 'skill.md');
    const content = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf-8') : '';

    const meta = SKILL_META[name] ?? { emoji: '⚙️', color: '#00ff88' };

    const purposeSection = extractSection(content, '🎯 Purpose');
    const proceduresSection =
      extractSection(content, '📋 Standard Operating Procedures') ||
      extractSection(content, '📋 Safe Practices') ||
      extractSection(content, '📋 Debugging Logic') ||
      extractSection(content, '📋 Guidelines') ||
      extractSection(content, '📋 Operations Guide') ||
      extractSection(content, '📋 Instructions') ||
      extractSection(content, '📋 Logging Conventions') ||
      extractSection(content, '📋.*');

    const usedByAgents = agents
      .filter(a => a.allowedSkills.includes(name))
      .map(a => a.name);

    return {
      name,
      title: name.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
      purpose: purposeSection || 'No purpose defined.',
      procedures: extractBullets(proceduresSection),
      rawContent: content,
      emoji: meta.emoji,
      color: meta.color,
      usedByAgents,
    } satisfies Skill;
  });
}

export function getSkill(name: string): Skill | null {
  return getSkills().find(s => s.name === name) ?? null;
}

// ─── Project loader ───────────────────────────────────────────────────────────

export function getProjects(): Project[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];

  // Exclude devswarm-hq itself to avoid the dashboard listing itself recursively
  const SELF_NAME = 'devswarm-hq';
  const projectNames = fs.readdirSync(PROJECTS_DIR).filter(n => {
    const full = path.join(PROJECTS_DIR, n);
    return fs.statSync(full).isDirectory() && !n.startsWith('.') && n !== SELF_NAME;
  });

  return projectNames.map(name => {
    const dir = path.join(PROJECTS_DIR, name);

    const pkgPath = path.join(dir, 'package.json');
    let packageJson: Record<string, unknown> | null = null;
    let techStack: string[] = [];

    if (fs.existsSync(pkgPath)) {
      try {
        packageJson = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
        const deps = {
          ...((packageJson?.dependencies as Record<string, string>) ?? {}),
          ...((packageJson?.devDependencies as Record<string, string>) ?? {}),
        };
        const techMap: Record<string, string> = {
          next: 'Next.js', react: 'React', vue: 'Vue', svelte: 'Svelte',
          express: 'Express', fastapi: 'FastAPI', prisma: 'Prisma',
          postgresql: 'PostgreSQL', mongodb: 'MongoDB', typescript: 'TypeScript',
          tailwindcss: 'Tailwind', docker: 'Docker', framer: 'Framer Motion',
        };
        techStack = Object.entries(techMap)
          .filter(([key]) => Object.keys(deps).some(d => d.includes(key)))
          .map(([, label]) => label);
      } catch {
        // ignore parse errors
      }
    }

    const readmePath = path.join(dir, 'README.md');
    const readme = fs.existsSync(readmePath)
      ? fs.readFileSync(readmePath, 'utf-8')
      : null;

    const desc =
      (packageJson?.description as string) ||
      readme?.split('\n').find(l => l.trim() && !l.startsWith('#')) ||
      'No description available.';

    return {
      name,
      description: desc,
      techStack,
      hasGit: fs.existsSync(path.join(dir, '.git')),
      hasDocker: fs.existsSync(path.join(dir, 'Dockerfile')) || fs.existsSync(path.join(dir, 'docker-compose.yml')),
      packageJson,
      readme,
    } satisfies Project;
  });
}

// ─── Graph data ───────────────────────────────────────────────────────────────

export function getGraphData(): GraphData {
  const agents = getAgents();
  const skills = getSkills();

  const nodes: GraphNode[] = [
    ...agents.map(a => ({
      id: `agent:${a.name}`,
      name: a.title,
      type: 'agent' as const,
      color: a.color,
      emoji: a.emoji,
    })),
    ...skills.map(s => ({
      id: `skill:${s.name}`,
      name: s.title,
      type: 'skill' as const,
      color: s.color,
      emoji: s.emoji,
    })),
  ];

  const links: GraphLink[] = agents.flatMap(a =>
    a.allowedSkills.map(sk => ({
      source: `agent:${a.name}`,
      target: `skill:${sk}`,
    }))
  );

  return { nodes, links };
}
