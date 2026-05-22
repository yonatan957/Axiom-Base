import { getGraphData } from '@/lib/agency';
import { GraphClient } from './GraphClient';

export const metadata = {
  title: 'Agent Graph — DevSwarm HQ',
  description: 'Interactive force-directed graph showing relationships between agents and skills.',
};

export default function GraphPage() {
  const graphData = getGraphData();
  return (
    <div style={{ paddingBottom: '56px' }}>
      <div className="page-header">
        <h1 className="page-title">
          Agency <span className="page-title-accent">Graph</span>
        </h1>
        <p className="page-subtitle">
          Interactive relationship map · Agents (cyan) connect to their Skills (green) · Click any node for details
        </p>
      </div>

      <div className="graph-legend">
        <div className="graph-legend-item">
          <div className="graph-legend-dot" style={{ background: '#00d4ff' }} />
          <span>Agent</span>
        </div>
        <div className="graph-legend-item">
          <div className="graph-legend-dot" style={{ background: '#00ff88' }} />
          <span>Skill</span>
        </div>
        <div className="graph-legend-item" style={{ color: 'var(--text-muted)' }}>
          <span>Drag · Zoom · Click to highlight</span>
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <GraphClient data={graphData} />
      </div>
    </div>
  );
}
