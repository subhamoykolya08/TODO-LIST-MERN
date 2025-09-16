import React, { useState, useContext } from 'react';
import API from '../api/axios';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await API.post('/auth/register', form);
      login(res.data.token, res.data.user);
      navigate('/todos');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div style={{ padding: 20 }} className='container card'>
      <h2>Register</h2>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <div><input placeholder="Username" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} /></div>
        <div><input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
        <div><input placeholder="Password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} /></div>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
