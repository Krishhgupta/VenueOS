import { useState, useEffect } from 'react';
import { Search, Bell } from 'lucide-react';
import useStore from '../store/useStore';

export default function TopNav() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const user = useStore(state => state.user);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="top-bar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '500' }}>Command Center</h2>
        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: '20px', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className="pulse-dot" style={{ background: 'var(--accent-success)' }}></div>
          Cloud & Edge Active
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{time} LOCAL</div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <button style={{ background: 'none', border: 'none', color: 'var(--text-main)', cursor: 'pointer' }}><Search size={20} /></button>
          <button style={{ background: 'none', border: 'none', color: 'var(--text-main)', cursor: 'pointer', position: 'relative' }}>
            <Bell size={20} />
            <span style={{ position: 'absolute', top: '-4px', right: '-4px', background: 'var(--accent-magenta)', width: '8px', height: '8px', borderRadius: '50%' }}></span>
          </button>
        </div>
        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img src={`https://ui-avatars.com/api/?name=${user.name}&background=10b981&color=fff`} alt="User" style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>{user.name}</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user.role}</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
