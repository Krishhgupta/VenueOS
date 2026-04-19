import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import useStore from './store/useStore';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import { Login, CrowdFlow, Incidents, Revenue, Settings } from './pages/Stubs';

function App() {
  const updateTelemetry = useStore(state => state.updateTelemetry);
  const updateQueues = useStore(state => state.updateQueues);

  // Global Telemetry Engine ticking here instead of local state
  useEffect(() => {
    const telemetry = setInterval(() => {
      updateTelemetry();
      updateQueues();
    }, 4000);
    return () => clearInterval(telemetry);
  }, [updateTelemetry, updateQueues]);

  return (
    <>
      <Toaster position="top-right" theme="dark" richColors />
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Protected Dashboard Shell */}
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="crowd-flow" element={<CrowdFlow />} />
          <Route path="incidents" element={<Incidents />} />
          <Route path="revenue" element={<Revenue />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
