import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { dummyUsers } from '../data/dummyData';

export default function Login() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'admin' | 'employee'>('employee');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (login(email, role)) {
      navigate(role === 'admin' ? '/admin' : '/employee');
    } else {
      setError('Invalid email or role combination');
    }
  };

  // Get available users for the selected role
  const availableUsers = dummyUsers.filter(u => u.role === role);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-10 w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-slate-900 rounded-lg mb-4">
            <span className="text-white text-xl font-semibold">C</span>
          </div>
          <h1 className="text-2xl font-semibold text-slate-900 mb-1.5 tracking-tight">Citech Portal</h1>
          <p className="text-sm text-slate-600">Sign in to access your workspace</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2.5 uppercase tracking-wide">
              Access Level
            </label>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setRole('admin');
                  setEmail('');
                  setError('');
                }}
                className={`flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-all ${role === 'admin'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
              >
                Administrator
              </button>
              <button
                type="button"
                onClick={() => {
                  setRole('employee');
                  setEmail('');
                  setError('');
                }}
                className={`flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-all ${role === 'employee'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
              >
                Employee
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2.5 uppercase tracking-wide">
              User Account
            </label>
            <select
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors"
              required
            >
              <option value="">Choose an account...</option>
              {availableUsers.map((user) => (
                <option key={user.id} value={user.email}>
                  {user.name} • {user.email}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <div className="bg-red-50 border-l-4 border-red-400 text-red-700 px-4 py-3 text-sm rounded">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-slate-900 text-white py-3 px-4 rounded-md text-sm font-medium hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 transition-colors mt-6"
          >
            Continue
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-200">
          <p className="text-xs text-slate-500 text-center">
            Demo environment • Select role and account to proceed
          </p>
        </div>
      </div>
    </div>
  );
}
