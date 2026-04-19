import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set) => ({
      // Auth slice
      user: { name: 'Admin', role: 'Director' }, // Auto-logged in for this preview
      login: (userData) => set({ user: userData }),
      logout: () => set({ user: null }),

      // Global settings
      settings: {
        theme: 'dark',
        notifications: true,
      },
      updateSettings: (newSettings) => set((state) => ({
        settings: { ...state.settings, ...newSettings }
      })),

      // Telemetry
      attendance: 42450,
      queuesActive: 3120,
      updateTelemetry: () => set((state) => ({
        attendance: state.attendance + Math.floor(Math.random() * 8) - 3,
        queuesActive: state.queuesActive + Math.floor(Math.random() * 12) - 5,
      })),

      // Queue Data
      queueData: [
        { name: 'Gate N', wait: 12 }, { name: 'Gate S', wait: 5 }, { name: 'Gate E', wait: 2 },
        { name: 'Gate W', wait: 8 }, { name: 'VIP', wait: 1 },
      ],
      updateQueues: () => set((state) => ({
        queueData: state.queueData.map(gate => ({
          ...gate,
          wait: Math.max(0, gate.wait + (Math.random() > 0.5 ? 1 : -1))
        }))
      })),

      // Incidents slice
      incidents: [
        { id: 1, type: 'critical', msg: 'Medical: Section 104, Row 12.', time: 'Just now', resolved: false },
        { id: 2, type: 'warning', msg: 'Density Alert: North Gate flow restricted by 20%.', time: '2m ago', resolved: false },
        { id: 3, type: 'info', msg: 'System: F&B inventory synced. Vendor 4 restocked.', time: '5m ago', resolved: false },
        { id: 4, type: 'warning', msg: 'Spill reported: Concourse West near Section 202.', time: '8m ago', resolved: false },
      ],
      resolveIncident: (id) => set((state) => ({
        incidents: state.incidents.map(inc => 
          inc.id === id ? { ...inc, resolved: true, resolveTime: new Date().toISOString() } : inc
        )
      })),
      addIncident: (incident) => set((state) => ({
        incidents: [{ id: Date.now(), time: 'Just now', resolved: false, ...incident }, ...state.incidents]
      })),
    }),
    {
      name: 'venue-os-storage',
      // We persist all state locally to meet requirement #11
    }
  )
);

export default useStore;
