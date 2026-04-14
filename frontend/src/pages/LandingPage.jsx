import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: '#FAF4EB' }}>
      <h1>Selamat Datang di Warung Fauget</h1>
      <p>Silakan masuk atau buat akun untuk mulai memesan makanan.</p>
      
      <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
        <button 
          onClick={() => navigate('/login')} 
          style={{ padding: '10px 30px', borderRadius: '20px', border: 'none', backgroundColor: '#d9d9d9', fontWeight: 'bold', cursor: 'pointer' }}
        >
          Login
        </button>
        <button 
          onClick={() => navigate('/register')} 
          style={{ padding: '10px 30px', borderRadius: '20px', border: 'none', backgroundColor: '#d9d9d9', fontWeight: 'bold', cursor: 'pointer' }}
        >
          Daftar
        </button>
      </div>
    </div>
  );
};

export default LandingPage;