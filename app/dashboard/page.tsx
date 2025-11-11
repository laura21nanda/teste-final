'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { withAuth } from '@/app/components/withAuth';
import './dashboard.css';

function Dashboard() {
  const router = useRouter();
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const name = localStorage.getItem('userName');
    if (name) setUserName(name);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('logged');
    localStorage.removeItem('userName');
    router.push('/');
  };

  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      {userName && <p className="dashboard-user">Bem-vindo, {userName}!</p>}

      <button onClick={handleLogout} className="dashboard-button">Sair</button>
    </div>
  );
}

export default withAuth(Dashboard);
