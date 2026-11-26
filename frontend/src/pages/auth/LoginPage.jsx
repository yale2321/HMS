import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    if (await login(email, password)) navigate('/dashboard');
  };

  return (
    <div className="h-screen flex items-center justify-center bg-brand-bg">
      <form onSubmit={submit} className="bg-white p-8 rounded-xl shadow-md w-96 space-y-4">
        <h1 className="text-2xl font-bold text-center">MediCore Login</h1>
        <input type="email" placeholder="admin@medicore.com" className="w-full border p-2 rounded" onChange={e => setEmail(e.target.value)} required/>
        <input type="password" placeholder="password123" className="w-full border p-2 rounded" onChange={e => setPassword(e.target.value)} required/>
        <button type="submit" className="w-full bg-brand-primary text-white p-2 rounded">Login</button>
      </form>
    </div>
  );
};
export default LoginPage;