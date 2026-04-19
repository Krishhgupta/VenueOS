import { useEffect } from 'react';
import useStore from '../store/useStore';
import LiveMetrics from '../components/LiveMetrics';
import StadiumOverview from '../components/StadiumOverview';
import IncidentFeed from '../components/IncidentFeed';
import QueueMonitor from '../components/QueueMonitor';

export default function Dashboard() {
  const { attendance, queueData, queuesActive, incidents } = useStore();
  
  // Local active incidents (not resolved)
  const activeIncidents = incidents.filter(i => !i.resolved);
  const avgWait = (queueData.reduce((acc, curr) => acc + curr.wait, 0) / queueData.length).toFixed(1);

  return (
    <div className="dashboard-grid">
      <LiveMetrics 
        attendance={attendance} 
        avgWait={avgWait} 
        queuesActive={queuesActive} 
        activeIncidents={activeIncidents.length} 
      />
      <StadiumOverview />
      <IncidentFeed incidents={activeIncidents} onDispatch={useStore.getState().resolveIncident} />
      <QueueMonitor data={queueData} />
    </div>
  );
}
