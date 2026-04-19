import { motion } from 'framer-motion';

export default function StadiumOverview() {
  return (
    <motion.div className="glass-panel heatmap-section" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
      <div className="glass-panel-header">
        Live Stadium Heatmap
        <div style={{ display: 'flex', gap: '8px', fontSize: '0.75rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '8px', height: '8px', background: 'var(--accent-cyan)', borderRadius: '50%' }}></div> Low</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '8px', height: '8px', background: 'var(--accent-warning)', borderRadius: '50%' }}></div> Med</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '8px', height: '8px', background: 'var(--accent-magenta)', borderRadius: '50%' }}></div> High</span>
        </div>
      </div>
      
      <div style={{ 
        flex: 1, 
        position: 'relative', 
        border: '1px solid rgba(255,255,255,0.05)', 
        borderRadius: '12px',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at center, rgba(79, 70, 229, 0.1) 0%, transparent 70%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {/* Mock Stadium Graphic */}
        <div style={{
          width: '60%',
          height: '60%',
          border: '2px solid rgba(255,255,255,0.1)',
          borderRadius: '50%',
          position: 'relative'
        }}>
          {/* Field */}
          <div style={{
            position: 'absolute',
            top: '25%', left: '30%', right: '30%', bottom: '25%',
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid var(--accent-success)',
            borderRadius: '10px'
          }}></div>

          {/* Zones */}
          <motion.div 
            animate={{ opacity: [0.4, 0.7, 0.4] }} 
            transition={{ duration: 3, repeat: Infinity }}
            style={{
              position: 'absolute', top: '-10%', left: '40%', width: '20%', height: '20%',
              background: 'radial-gradient(circle, var(--accent-magenta) 0%, transparent 70%)',
            }} 
          >
            <span style={{position:'absolute', top: '-20px', left: '-20px', fontSize: '0.75rem'}}>North Gate: High</span>
          </motion.div>

          <motion.div 
            animate={{ opacity: [0.2, 0.5, 0.2] }} 
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            style={{
              position: 'absolute', bottom: '10%', right: '10%', width: '30%', height: '30%',
              background: 'radial-gradient(circle, var(--accent-cyan) 0%, transparent 70%)',
            }} 
          />
          
          <motion.div 
            animate={{ opacity: [0.5, 0.8, 0.5] }} 
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            style={{
              position: 'absolute', top: '40%', left: '10%', width: '15%', height: '15%',
              background: 'radial-gradient(circle, var(--accent-warning) 0%, transparent 70%)',
            }}
          >
             <span style={{position:'absolute', left: '-60px', top: '10px', fontSize: '0.75rem'}}>Concourse A</span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
