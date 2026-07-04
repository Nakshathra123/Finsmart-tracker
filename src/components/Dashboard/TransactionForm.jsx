import React, { useState } from 'react';

const TransactionForm = ({ handleAddTransaction }) => {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('Food');

  const onSubmit = (e) => {
    e.preventDefault();
    const newRecord = {
      id: Date.now().toString(),
      text,
      amount: type === 'expense' ? -Math.abs(Number(amount)) : Math.abs(Number(amount)),
      type,
      category,
      created_at: new Date().toISOString()
    };
    handleAddTransaction(newRecord);
    setText('');
    setAmount('');
  };

  // Modern input/select style object
  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    border: '1px solid #e2e8f0',
    backgroundColor: '#f8fafc',
    fontSize: '14px',
    marginBottom: '16px',
    outline: 'none',
    transition: 'border 0.2s'
  };

  return (
    <div style={{ 
      background: '#ffffff', 
      padding: '32px', 
      borderRadius: '24px', 
      boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05), 0 8px 10px -6px rgba(0,0,0,0.05)',
      border: '1px solid #f1f5f9'
    }}>
      <h3 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '24px', color: '#1e293b' }}>
        Add Transaction
      </h3>
      <form onSubmit={onSubmit}>
        <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="What was this for?" style={inputStyle} required />
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount (₹)" style={inputStyle} required />
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <select value={type} onChange={(e) => setType(e.target.value)} style={inputStyle}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <select value={category} onChange={(e) => setCategory(e.target.value)} style={inputStyle}>
            <option value="Food">Food</option>
            <option value="Bills">Bills</option>
            <option value="Salary">Salary</option>
            <option value="Investment">Investment</option>
            <option value="Shopping">Shopping</option>
            <option value="Travel">Travel</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <button type="submit" style={{ 
          width: '100%', 
          padding: '14px', 
          backgroundColor: '#4f46e5', 
          color: '#ffffff', 
          border: 'none', 
          borderRadius: '12px', 
          fontWeight: '600', 
          cursor: 'pointer',
          marginTop: '8px'
        }}>
          Save Transaction
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;