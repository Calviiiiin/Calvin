import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost/api_fauget/login.php', formData);
      if (response.data.status === 'success') {
        const user = response.data.data;
        // Simpan sesi user sederhana menggunakan localStorage
        localStorage.setItem('user', JSON.stringify(user));
        
        // Cek Role untuk mengarahkan sesuai flowchart [6] atau [12]
        if(user.role === 'admin') {
          navigate('/admin'); // Arahkan ke Dashboard Admin
        } else {
          navigate('/home'); // Arahkan ke Home Page user
        }
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className="auth-container">
      <div className="logo-container">
        <img src="/logo-fauget.png" alt="Warung Fauget" />
      </div>

      <form onSubmit={handleLogin} className="auth-form">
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

export default Login;