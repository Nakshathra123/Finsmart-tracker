import React from 'react';

const StartCard = ({ label, value, color, borderLeft }) => (
  <div style={{ 
    background: '#0f172a', padding: '30px', borderRadius: '24px', 
    border: '1px solid #1e293b', borderLeft: borderLeft || '1px solid #1e293b',
    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.3)' 
  }}>
    <span style={{ fontSize: '13px', fontWeight: '800', color: color || '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>
      {label}
    </span>
    <h2 style={{ fontSize: '38px', margin: '12px 0 0 0', fontWeight: '800', color: color || '#ffffff', letterSpacing: '-0.5px' }}>
      {value}
    </h2>
  </div>
);

export default StartCard;