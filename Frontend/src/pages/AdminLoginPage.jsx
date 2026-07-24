import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import SEO from '../components/common/SEO';
import { HiLockClosed, HiShieldCheck } from 'react-icons/hi';

const AdminLoginPage = () => {
  const { login, verify2FA } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1: Password, 2: 2FA Code
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [twoFactorToken, setTwoFactorToken] = useState('');
  const [tempToken, setTempToken] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await login(credentials);
      if (data.requires2FA) {
        setTempToken(data.tempToken);
        setStep(2);
        toast.info('Please enter your 2FA Google Authenticator code.');
      } else {
        toast.success('Admin login successful!');
        navigate('/secure-admin-portal-2026/dashboard');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handle2FASubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await verify2FA({ token: twoFactorToken, tempToken });
      toast.success('2FA verification successful!');
      navigate('/secure-admin-portal-2026/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Invalid 2FA code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO title="Secure Admin Portal" />

      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-800 rounded-xl shadow-2xl border border-slate-700 overflow-hidden">
          {/* Header */}
          <div className="p-8 bg-slate-900/80 border-b border-slate-700 text-center">
            <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto mb-3">
              {step === 1 ? <HiLockClosed className="w-6 h-6" /> : <HiShieldCheck className="w-6 h-6" />}
            </div>
            <h1 className="text-xl font-serif text-amber-300 font-bold tracking-wider uppercase">
              JEWELS ADMIN PORTAL
            </h1>
            <p className="text-xs text-slate-400 mt-1 font-sans">
              {step === 1 ? 'Authorized Personnel Access Only' : 'Enter 6-Digit 2FA Authenticator Code'}
            </p>
          </div>

          {/* Form Step 1: Email & Password */}
          {step === 1 && (
            <form onSubmit={handleLoginSubmit} className="p-8 space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                  Admin Email
                </label>
                <input
                  type="email"
                  required
                  value={credentials.email}
                  onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                  placeholder="admin@jewels.com"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-md text-white text-sm focus:ring-1 focus:ring-amber-500 focus:border-amber-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                  Master Password
                </label>
                <input
                  type="password"
                  required
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  placeholder="••••••••••••"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-md text-white text-sm focus:ring-1 focus:ring-amber-500 focus:border-amber-500 outline-hidden"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-slate-950 text-xs font-bold uppercase tracking-widest rounded-md transition shadow-lg disabled:opacity-50 mt-4"
              >
                {loading ? 'Authenticating...' : 'Secure Sign In'}
              </button>
            </form>
          )}

          {/* Form Step 2: 2FA Verification */}
          {step === 2 && (
            <form onSubmit={handle2FASubmit} className="p-8 space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                  2FA Code
                </label>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={twoFactorToken}
                  onChange={(e) => setTwoFactorToken(e.target.value)}
                  placeholder="123456"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-md text-amber-300 text-center font-mono text-xl tracking-widest focus:ring-1 focus:ring-amber-500 outline-hidden"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-slate-950 text-xs font-bold uppercase tracking-widest rounded-md transition shadow-lg disabled:opacity-50"
              >
                {loading ? 'Verifying...' : 'Verify 2FA Code'}
              </button>

              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full text-center text-xs text-slate-400 hover:text-slate-200 mt-2"
              >
                ← Back to Login
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminLoginPage;
