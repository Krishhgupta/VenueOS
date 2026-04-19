import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function IncidentFeed({ incidents, onDispatch }) {
  const [dispatchingId, setDispatchingId] = useState(null);

  const handleAction = (id) => {
    setDispatchingId(id);
    setTimeout(() => {
      onDispatch(id);
      setDispatchingId(null);
    }, 1200);
  };

  return (
    <motion.div className="glass-panel feed-section" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
      <div className="glass-panel-header">
        Auto-Dispatch Feed
        <span style={{ background: 'rgba(255,0,85,0.2)', color: 'var(--accent-magenta)', padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem' }}>AI Active</span>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <AnimatePresence>
          {incidents.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: 'var(--accent-success)', textAlign: 'center', margin: 'auto' }}>
              All Clear. No Active Incidents.
            </motion.div>
          ) : (
            incidents.map((inc) => (
              <motion.div 
                key={inc.id} 
                className={`feed-item ${inc.type}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9, x: 20 }}
                transition={{ duration: 0.2 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  {inc.icon} <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>{inc.msg}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{inc.time}</span>
                  <button 
                    className="btn-dispatch"
                    onClick={() => handleAction(inc.id)}
                    disabled={dispatchingId === inc.id}
                    style={{ opacity: dispatchingId === inc.id ? 0.7 : 1, cursor: dispatchingId === inc.id ? 'wait' : 'pointer' }}
                  >
                    {dispatchingId === inc.id ? 'Processing...' : inc.type === 'info' ? 'Acknowledge' : 'Dispatch Staff'}
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
