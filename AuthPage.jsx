import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../services/api.js';
import Loader from '../components/Loader.jsx';

function AuthPage() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload =
        mode === 'register'
          ? form
          : { email: form.email, password: form.password };
      const fn = mode === 'register' ? register : login;
      const { data } = await fn(payload);
      localStorage.setItem('nf_token', data.token);
      localStorage.setItem('nf_user', JSON.stringify(data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <div className="bg-surface border border-zinc-800 rounded-2xl p-6">
        <div className="flex mb-6 text-sm border-b border-zinc-800">
          <button
            className={`flex-1 py-2 ${
              mode === 'login'
                ? 'text-accent border-b border-accent'
                : 'text-muted'
            }`}
            onClick={() => setMode('login')}
          >
            Login
          </button>
          <button
            className={`flex-1 py-2 ${
              mode === 'register'
                ? 'text-accent border-b border-accent'
                : 'text-muted'
            }`}
            onClick={() => setMode('register')}
          >
            Register
          </button>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div>
              <label className="block text-xs text-muted mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full bg-background border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
              />
            </div>
          )}
          <div>
            <label className="block text-xs text-muted mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full bg-background border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
            />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              minLength={6}
              className="w-full bg-background border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
            />
          </div>
          {error && (
            <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/40 rounded-md px-3 py-2">
              {error}
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 px-4 py-2 rounded-full bg-accent text-black font-semibold hover:bg-accentSoft transition disabled:opacity-60"
          >
            {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create Account'}
          </button>
        </form>
      </div>
      {loading && <Loader />}
    </div>
  );
}

export default AuthPage;


