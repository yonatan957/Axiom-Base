import { getAgents } from '@/lib/agency';
import { MissionClient } from './MissionClient';

export const metadata = {
  title: 'Mission Dispatcher — DevSwarm HQ',
  description: 'Describe a mission and DevSwarm will route it to the right agent.',
};

export default function MissionPage() {
  const agents = getAgents();
  return (
    <div style={{ paddingBottom: '56px' }}>
      <div className="page-header">
        <h1 className="page-title">
          Mission <span className="page-title-accent">Dispatcher</span>
        </h1>
        <p className="page-subtitle">
          Describe your mission — the system will route it to the best agent and show their full profile
        </p>
      </div>
      <MissionClient agents={agents} />
    </div>
  );
}
