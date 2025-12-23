import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios'; // API call ke liye

const SignupPage = () => {
  const navigate = useNavigate();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(''); // Error show karne ke liye

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      // --- ASAL BACKEND CONNECTION ---
      // Ye line aapke Node.js backend ko data bhejegi
      const res = await axios.post('/api/users/register', { 
        name, 
        email, 
        password 
      });

      console.log("Response from Backend:", res.data);
      
      alert("Account Created Successfully!");
      navigate('/login'); 

    } catch (err) {
      console.error(err);
      // Agar backend se error aaye (jaise "User already exists")
      setError(err.response?.data?.message || "Signup Failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] bg-gray-100">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-center text-gray-900">Create Account</h2>
        
        {/* Error Message Show karne ke liye */}
        {error && <div className="bg-red-100 text-red-700 p-2 rounded mb-4 text-sm">{error}</div>}

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input 
              type="text" value={name} onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 mt-1 border rounded-lg" required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <input 
              type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 mt-1 border rounded-lg" required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input 
              type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 mt-1 border rounded-lg" required
            />
          </div>
          <button type="submit" className="w-full px-4 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700 font-semibold">
            Create Account
          </button>
        </form>
        
        <p className="text-sm text-center text-gray-600">
          Already have an account? <Link to="/login" className="text-blue-600">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;