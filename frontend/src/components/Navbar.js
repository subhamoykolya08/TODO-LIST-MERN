import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    nav('/login');
  };

  return (
    <nav style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
      <Link to="/" style={{textDecoration:'none', fontWeight:500 , padding:'8px'}}>Home</Link>
      {user ? (
        <>
          <span style={{ marginLeft: 10, fontWeight:'bold' }}>Hi, {user.username}</span>
          <button style={{ marginLeft: 10 }} onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <>
          <Link style={{ marginLeft: 10 }} to="/login">Login</Link>
          <Link style={{ marginLeft: 10 }} to="/register">Register</Link>
        </>
      )}
    </nav>
  );
}
