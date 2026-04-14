import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    nama_produk: '',
    kategori: 'Ayam',
    harga: '',
    gambar: ''
  });
  const navigate = useNavigate();

  // Proteksi Halaman: Pastikan yang masuk benar-benar Admin
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || user.role !== 'admin') {
      alert('Akses Ditolak! Anda bukan Admin.');
      navigate('/login');
    } else {
      fetchProducts();
    }
  }, [navigate]);

  // Fungsi Lihat Daftar Produk [cite: 9]
  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost/api_fauget/get_products.php');
      if (response.data.status === 'success') {
        setProducts(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost/api_fauget/add_product.php', formData);
      if (response.data.status === 'success') {
        alert(response.data.message);
        fetchProducts(); // Refresh tabel setelah nambah
        setFormData({ nama_produk: '', kategori: 'Ayam', harga: '', gambar: '' }); // Reset form
      }
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  // Fungsi Pilih produk yang akan di hapus & Konfirmasi Hapus [cite: 17, 18]
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Apakah Anda yakin ingin menghapus produk ini?'); // Konfirmasi Hapus [cite: 18]
    if (confirmDelete) {
      try {
        const response = await axios.post('http://localhost/api_fauget/delete_product.php', { id });
        if (response.data.status === 'success') {
          alert(response.data.message); // Tampilkan Pesan Produk di hapus [cite: 20]
          fetchProducts(); // Refresh tabel
        }
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Dashboard Admin - Warung Fauget</h2>
      
      {/* Form Tambah Produk */}
      <div style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '15px' }}>
        <h3>Tambah Menu Baru</h3>
        <form onSubmit={handleAddProduct} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <input type="text" name="nama_produk" placeholder="Nama Menu" value={formData.nama_produk} onChange={handleInputChange} required />
          <select name="kategori" value={formData.kategori} onChange={handleInputChange}>
            <option value="Ayam">Ayam</option>
            <option value="Ikan">Ikan</option>
            <option value="Telur">Telur</option>
            <option value="Rendang">Rendang</option>
          </select>
          <input type="number" name="harga" placeholder="Harga (Rp)" value={formData.harga} onChange={handleInputChange} required />
          <input type="text" name="gambar" placeholder="URL Gambar" value={formData.gambar} onChange={handleInputChange} />
          <button type="submit">Tambah Produk</button>
        </form>
      </div>

      {/* Daftar Produk */}
      <h3>Daftar Menu Tersedia</h3>
      <table border="1" cellPadding="10" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th>ID</th>
            <th>Nama Produk</th>
            <th>Kategori</th>
            <th>Harga</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.nama_produk}</td>
              <td>{item.kategori}</td>
              <td>Rp {item.harga}</td>
              <td>
                <button onClick={() => handleDelete(item.id)} style={{ color: 'red' }}>Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;