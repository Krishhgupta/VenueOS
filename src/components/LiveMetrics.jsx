import { TrendingUp, TrendingDown, Users, Ticket, Clock, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LiveMetrics({ attendance, avgWait, queuesActive, activeIncidents }) {
  const metrics = [
    { title: 'Current Attendance', value: attendance.toLocaleString(), target: '/ 55,000', trend: '+12% from avg', trendUp: true, icon: <Users size={20} color="var(--accent-cyan)" /> },
    { title: 'Avg Gate Wait Time', value: avgWait, target: 'min', trend: '-1.5 min vs avg', trendUp: true, icon: <Clock size={20} color="var(--accent-success)" /> },
    { title: 'Virtual Queues Active', value: queuesActive.toLocaleString(), target: 'fans', trend: '+5% adoption', trendUp: true, icon: <Ticket size={20} color="var(--accent-indigo)" /> },
    { title: 'Active Incidents', value: activeIncidents, target: '', trend: activeIncidents > 2 ? '+2 in last 10m' : 'Stable', trendUp: activeIncidents <= 2, icon: <AlertCircle size={20} color={activeIncidents > 0 ? "var(--accent-magenta)" : "var(--accent-success)"} /> }
  ];

  return (
    <div className="metrics-row">
      {metrics.map((m, i) => (
        <motion.div key={i} className="glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
          <div className="glass-panel-header">{m.title}{m.icon}</div>
          <motion.div 
            className="metric-value"
            key={m.value} // Forces animation remount on changing values
            initial={{ opacity: 0.5, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {m.value} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>{m.target}</span>
          </motion.div>
          <div className={`metric-trend ${m.trendUp ? 'trend-up' : 'trend-down'}`}>
            {m.trendUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {m.trend}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
