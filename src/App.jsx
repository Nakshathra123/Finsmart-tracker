import React, { useState, useEffect } from 'react';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import TransactionForm from './components/Dashboard/TransactionForm';
import StartCard from './components/Dashboard/StartCard';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);
  
  // Load data from LocalStorage on initial load
  const [userData, setUserData] = useState(() => {
    const saved = localStorage.getItem('finSmartData');
    return saved ? JSON.parse(saved) : {};
  });

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Persist to LocalStorage whenever userData changes
  useEffect(() => {
    localStorage.setItem('finSmartData', JSON.stringify(userData));
  }, [userData]);

  const handleAddTransaction = (newRecord) => {
    // Input Validation
    if (newRecord.amount === 0 || isNaN(newRecord.amount)) {
      alert("Please enter a valid amount greater than 0");
      return;
    }
    setUserData(prev => ({
      ...prev,
      [currentUser]: [newRecord, ...(prev[currentUser] || [])]
    }));
  };

  // ... (handleLogin, handleRegister, balance logic remain the same)
   const handleLogin = (e) => {
  e.preventDefault();
  
  // Check if the email exists in our records
  if (userData.hasOwnProperty(email)) {
    setCurrentUser(email);
    setCurrentPage('dashboard');
  } else {
    alert("Account not found! Please register first.");
  }
};
  const handleRegister = (e) => { e.preventDefault(); setUserData(prev => ({ ...prev, [email]: [] })); setCurrentPage('login'); };

  const userTransactions = userData[currentUser] || [];
  const totalIncome = userTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + Math.abs(t.amount), 0);
  const totalExpense = userTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + Math.abs(t.amount), 0);
  const balance = totalIncome - totalExpense;

  if (currentPage === 'login') return <Login email={email} setEmail={setEmail} password={password} setPassword={setPassword} handleLogin={handleLogin} handleDemoMode={() => { setCurrentUser('demo@user.com'); setCurrentPage('dashboard'); }} setCurrentPage={setCurrentPage} />;
  if (currentPage === 'register') return <Register email={email} setEmail={setEmail} password={password} setPassword={setPassword} handleRegister={handleRegister} setCurrentPage={setCurrentPage} />;

  return (
    <div style={{ background: '#1b4647', minHeight: '100vh', padding: '20px', color: '#fff', fontFamily: 'Inter, sans-serif' }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', maxWidth: '1100px', margin: '0 auto 40px auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h1 style={{ margin: 0, fontSize: '24px' }}>FinSmart</h1>
          <span style={{ color: '#94a3b8', fontSize: '12px' }}>{currentUser}</span>
        </div>
        <button onClick={() => { setCurrentUser(null); setCurrentPage('login'); }} style={{ background: '#ef4444', border: 'none', color: 'white', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}>Logout</button>
      </nav>

      {/* Responsive Grid: Changes columns based on screen size */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gap: '20px', marginBottom: '40px', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
        <StartCard label="Balance" value={`₹${balance}`} color="#10b981" />
        <StartCard label="Income" value={`₹${totalIncome}`} color="#3b82f6" />
        <StartCard label="Expenses" value={`₹${totalExpense}`} color="#f43f5e" />
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gap: '32px', gridTemplateColumns: '1fr' /* Default mobile */, '@media (min-width: 768px)': { gridTemplateColumns: '400px 1fr' } }}>
        <TransactionForm handleAddTransaction={handleAddTransaction} />
        
        <div style={{ background: '#0f172a', padding: '24px', borderRadius: '24px', border: '1px solid #1e293b' }}>
          <h3>Recent</h3>
          {userTransactions.map(t => (
            <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #1e293b' }}>
              <div><div style={{ fontWeight: 'bold' }}>{t.text}</div><div style={{ fontSize: '12px', color: '#94a3b8' }}>{t.category}</div></div>
              <div style={{ color: t.type === 'income' ? '#10b981' : '#f43f5e', fontWeight: 'bold' }}>{t.type === 'income' ? '+' : '-'}₹{Math.abs(t.amount)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;