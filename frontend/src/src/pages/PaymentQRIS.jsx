import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './UserStyles.css'; // Pastikan file UserStyles.css juga sudah Anda buat ya!

const PaymentQRIS = () => {
  const [pesanan, setPesanan] = useState(null);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Ambil data user yang login dan pesanan yang dipilih dari localStorage
    const dataUser = JSON.parse(localStorage.getItem('user'));
    const dataPesanan = JSON.parse(localStorage.getItem('pesanan_sekarang'));

    if (!dataUser) {
      alert("Silakan login terlebih dahulu!");
      navigate('/login');
    } else if (!dataPesanan) {
      navigate('/menu'); // Kembali ke menu jika tidak ada pesanan
    } else {
      setUser(dataUser);
      setPesanan(dataPesanan);
    }
  }, [navigate]);

  const handleKonfirmasiPembayaran = async () => {
    try {
      // Ganti URL dengan endpoint API Anda jika berbeda
      const response = await axios.post('http://localhost/api_fauget/checkout.php', {
        user_id: user.id,
        total_harga: pesanan.harga
      });

      if (response.data.status === 'success') {
        localStorage.removeItem('pesanan_sekarang'); // Bersihkan pesanan sementara
        navigate('/success'); // Lanjut ke halaman sukses
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error('Error checkout:', error);
      // Jika API belum siap, kita bisa simulasi sukses dulu untuk testing UI:
      // localStorage.removeItem('pesanan_sekarang');
      // navigate('/success');
    }
  };

  // Tampilan loading sementara jika data belum siap
  if (!pesanan) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Memuat data pesanan...</p>;

  return (
    <div className="user-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      
      <div style={{ backgroundColor: '#ffb6c1', padding: '30px', borderRadius: '15px', marginTop: '50px', textAlign: 'center' }}>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px' }}>
          <h2>Konfirmasi Pembayaran</h2>
          <p>Anda akan membayar: <strong>{pesanan.nama_produk}</strong></p>
          <h3 style={{ color: '#d32f2f' }}>Rp {new Intl.NumberFormat('id-ID').format(pesanan.harga)}</h3>
          
          <hr style={{ margin: '20px 0' }}/>
          
          <p style={{ fontWeight: 'bold' }}>GREGORIUS CALVIN JABAR</p>
          <p style={{ fontSize: '12px' }}>NMID: ID1026496041389</p>
          
          {/* Pastikan ada file qris.png di folder public/ Anda */}
          <img 
            src="/qris.png" 
            alt="QRIS Pembayaran" 
            style={{ width: '250px', margin: '20px 0' }} 
          />
          
          <p style={{ fontSize: '14px', marginBottom: '20px' }}>Silakan scan QR Code di atas menggunakan aplikasi e-wallet atau m-banking Anda.</p>
          
          <button 
            onClick={handleKonfirmasiPembayaran}
            style={{ padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Saya Sudah Membayar
          </button>
        </div>
      </div>
      
    </div>
  );
};

export default PaymentQRIS;