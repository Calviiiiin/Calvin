import React from 'react';
import { useNavigate } from 'react-router-dom';
import './UserStyles.css'; // Kita akan buat file CSS khusus untuk UI User

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="user-container">
      {/* Navigasi / Header */}
      <nav className="navbar">
        <div className="logo-area">
          <img src="/logo-fauget.png" alt="Warung Fauget Logo" className="logo" />
        </div>
        <div className="nav-links">
          <span className="active" onClick={() => navigate('/home')}>Home</span>
          <span onClick={() => navigate('/menu')}>Menu</span>
          <span onClick={() => navigate('/tentang-kami')}>Tentang Kami</span>
        </div>
      </nav>

      {/* Konten Hero / Utama */}
      <div className="hero-section">
        <div className="hero-text">
          <h1>Makanan Sehat<br/>ternyata Tak<br/>semahal itu!!</h1>
        </div>
        
        <div className="bestseller-section">
          <h3 className="bestseller-title">BEST SELLER</h3>
          <div className="bestseller-circle">
            {/* Ganti dengan URL gambar produk best seller Anda */}
            <img src="/bestseller-ayam.png" alt="Ayam Best Seller" className="bestseller-img" />
          </div>
        </div>
      </div>

      {/* Dekorasi Bawah (Meja Kayu & Makanan) biasanya diatur via CSS background */}
    </div>
  );
};

export default Home;