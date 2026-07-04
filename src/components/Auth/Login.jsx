import React from 'react';

const Login = ({ email, setEmail, password, setPassword, handleLogin, handleDemoMode, setCurrentPage }) => {
  return (
    <div style={{ backgroundColor: '#020617', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: '"Urbanist", sans-serif' }}>
      <div style={{ background: '#0f172a', padding: '48px', borderRadius: '24px', border: '1px solid #1e293b', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', width: '100%', maxWidth: '420px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#fff', margin: '0' }}>Welcome Back</h2>
        </div>
        
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '600', color: '#10b981', textTransform: 'uppercase', letterSpacing: '1px' }}>Email Address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #1e293b', background: '#020617', color: '#fff', fontSize: '15px', outline: 'none' }} required />
          </div>
          <div style={{ marginBottom: '32px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '600', color: '#10b981', textTransform: 'uppercase', letterSpacing: '1px' }}>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #1e293b', background: '#020617', color: '#fff', fontSize: '15px', outline: 'none' }} required />
          </div>
          <button type="submit" style={{ width: '100%', padding: '14px', backgroundColor: '#10b981', color: '#020617', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: '800', fontSize: '16px' }}>Access Dashboard</button>
        </form>

        <button 
          onClick={handleDemoMode}
          style={{ width: '100%', padding: '14px', marginTop: '20px', backgroundColor: 'transparent', color: '#10b981', border: '1px solid #10b981', borderRadius: '12px', cursor: 'pointer', fontWeight: '800' }}
        >
          Use Demo Mode
        </button>
        
        <p style={{ textAlign: 'center', fontSize: '15px', color: '#64748b', marginTop: '24px' }}>
          New to FinSmart? <span onClick={() => setCurrentPage('register')} style={{ color: '#10b981', cursor: 'pointer', fontWeight: '700' }}>Create Account</span>
        </p>
      </div>
    </div>
  );
};

export default Login;