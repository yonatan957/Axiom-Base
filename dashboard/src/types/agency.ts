export interface Agent {
  name: string;
  title: string;
  goal: string;
  responsibilities: string[];
  allowedSkills: string[];
  behavior: string;
  outputFormat: string;
  rawContent: string;
  emoji: string;
  color: string;
}

export interface Skill {
  name: string;
  title: string;
  purpose: string;
  procedures: string[];
  rawContent: string;
  emoji: string;
  color: string;
  usedByAgents: string[];
}

export interface Project {
  name: string;
  description: string;
  techStack: string[];
  hasGit: boolean;
  hasDocker: boolean;
  packageJson: Record<string, unknown> | null;
  readme: string | null;
}

export interface GraphNode {
  id: string;
  name: string;
  type: 'agent' | 'skill';
  color: string;
  emoji: string;
}

export interface GraphLink {
  source: string;
  target: string;
}

export interface GraphData {
  nodes: GraphNode[];
  links: GraphLink[];
}

export const AGENT_META: Record<string, { emoji: string; color: string }> = {
  architect:   { emoji: '🏗️', color: '#00d4ff' },
  developer:   { emoji: '💻', color: '#00b8d9' },
  reviewer:    { emoji: '🔍', color: '#8b5cf6' },
  deployer:    { emoji: '🚀', color: '#f59e0b' },
  ai_engineer: { emoji: '🤖', color: '#ec4899' },
  toolmaker:   { emoji: '🔧', color: '#10b981' },
};

export const SKILL_META: Record<string, { emoji: string; color: string }> = {
  git_workflow:          { emoji: '🌿', color: '#00ff88' },
  code_conventions:      { emoji: '📐', color: '#00e676' },
  debugging:             { emoji: '🐛', color: '#ff6b6b' },
  dependency_management: { emoji: '📦', color: '#ffd166' },
  infra_management:      { emoji: '⚙️', color: '#06b6d4' },
  observability:         { emoji: '📊', color: '#a78bfa' },
  web_search:            { emoji: '🔎', color: '#34d399' },
};
