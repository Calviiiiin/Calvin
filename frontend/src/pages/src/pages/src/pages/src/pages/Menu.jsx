import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './UserStyles.css';

const Menu = () => {
  const [products, setProducts] = useState([]);
  const [activeKategori, setActiveKategori] = useState('Ayam');
  const navigate = useNavigate();

  // Mengambil data dari Backend PHP setiap kali activeKategori berubah
  useEffect(() => {
    fetchMenu(activeKategori);
  }, [activeKategori]);

  const fetchMenu = async (kategori) => {
    try {
      const response = await axios.get(`http://localhost/api_fauget/get_products.php?kategori=${kategori}`);
      if (response.data.status === 'success') {
        setProducts(response.data.data);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.error('Error fetching menu:', error);
    }
  };

  // Fungsi saat gambar makanan di-klik (Sesuai Flowchart [21] -> [22])
  const handlePilihMenu = (produk) => {
    // Simpan detail pesanan sementara ke localStorage sebelum pindah ke pembayaran
    localStorage.setItem('pesanan_sekarang', JSON.stringify(produk));
    navigate('/payment'); 
  };

  return (
    <div className="user-container">
      {/* Navigasi / Header */}
      <nav className="navbar">
        <div className="logo-area">
          <img src="/logo-fauget.png" alt="Warung Fauget" className="logo" />
        </div>
        <div className="nav-links">
          <span onClick={() => navigate('/home')}>Home</span>
          <span className="active" onClick={() => navigate('/menu')}>Menu</span>
          <span onClick={() => navigate('/tentang-kami')}>Tentang Kami</span>
        </div>
      </nav>

      {/* Filter Kategori */}
      <div className="kategori-filter">
        <button 
          className={activeKategori === 'Ayam' ? 'btn-kategori active' : 'btn-kategori'} 
          onClick={() => setActiveKategori('Ayam')}>Ayam
        </button>
        <button 
          className={activeKategori === 'Ikan' ? 'btn-kategori active' : 'btn-kategori'} 
          onClick={() => setActiveKategori('Ikan')}>Ikan
        </button>
        <button 
          className={activeKategori === 'Telur' ? 'btn-kategori active' : 'btn-kategori'} 
          onClick={() => setActiveKategori('Telur')}>Telur
        </button>
        <button 
          className={activeKategori === 'Rendang' ? 'btn-kategori active' : 'btn-kategori'} 
          onClick={() => setActiveKategori('Rendang')}>Rendang
        </button>
      </div>

      {/* Grid Produk */}
      <div className="product-grid">
        {products.length > 0 ? (
          products.map((item) => (
            <div key={item.id} className="product-card" onClick={() => handlePilihMenu(item)}>
              <img src={item.gambar} alt={item.nama_produk} className="product-img" />
              <div className="product-info">
                <p className="product-name">{item.nama_produk}</p>
                <p className="product-price">
                  {/* Format angka ke Rupiah */}
                  {new Intl.NumberFormat('id-ID', { style: 'decimal' }).format(item.harga)}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: 'center', width: '100%' }}>Menu belum tersedia di kategori ini.</p>
        )}
      </div>
    </div>
  );
};

export default Menu;