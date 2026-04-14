import React from 'react';
import { useNavigate } from 'react-router-dom';
import './UserStyles.css';

const PaymentSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="user-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      
      {/* Teks utama sesuai gambar */}
      <h1 style={{ 
        color: '#8B0000', 
        fontSize: '3rem', 
        textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
        fontFamily: 'serif' 
      }}>
        PAYMENT SUCCESS
      </h1>
      
      <p style={{ marginTop: '20px', fontSize: '1.2rem' }}>Terima kasih, pesanan Anda sedang diproses!</p>

      <button 
        onClick={() => navigate('/home')}
        style={{ 
          marginTop: '40px', 
          padding: '10px 30px', 
          backgroundColor: '#333', 
          color: 'white', 
          border: 'none', 
          borderRadius: '25px', 
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
      >
        Kembali ke Beranda
      </button>

      {/* Dekorasi meja kayu dan bahan makanan diatur via background di UserStyles.css */}
    </div>
  );
};

export default PaymentSuccess;