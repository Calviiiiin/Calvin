import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    nama_lengkap: '',
    email: '',
    password: ''
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost/api_fauget/register.php', formData);
      if (response.data.status === 'success') {
        alert('Pendaftaran berhasil! Silakan Login.');
        navigate('/login'); // Arahkan ke halaman login sesuai flowchart [4] -> [5]
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className="auth-container">
      {/* Asumsikan Anda menambahkan logo Warung Fauget di atas form seperti di gambar */}
      <div className="logo-container">
        <img src="/logo-fauget.png" alt="Warung Fauget" />
      </div>
      
      <form onSubmit={handleRegister} className="auth-form">
        <input 
          type="text" 
          name="nama_lengkap" 
          placeholder="Nama Lengkap" 
          onChange={handleChange} 
          required 
          className="input-field"
        />
        <input 
          type="email" 
          name="email" 
          placeholder="Email" 
          onChange={handleChange} 
          required 
          className="input-field"
        />
        <input 
          type="password" 
          name="password" 
          placeholder="Password" 
          onChange={handleChange} 
          required 
          className="input-field"
        />
        <button type="submit" className="btn-oke">OKE</button>
      </form>
    </div>
  );
};

export default register;