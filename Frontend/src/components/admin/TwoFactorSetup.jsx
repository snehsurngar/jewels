import React, { useState } from 'react';
import { authService } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import LoadingSpinner from '../common/LoadingSpinner';

const TwoFactorSetup = ({ onSuccess }) => {
  const { setAdmin } = useAuth();
  const [step, setStep] = useState(1); // 1: Initial, 2: Scan QR, 3: Success
  const [qrCode, setQrCode] = useState('');
  const [secret, setSecret] = useState('');
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);

  const handleStartSetup = async () => {
    setLoading(true);
    try {
      const response = await authService.setup2FA();
      if (response.data?.status === 'success') {
        setQrCode(response.data.data.qrCode);
        setSecret(response.data.data.secret);
        setStep(2);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to generate 2FA setup details.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyConfirm = async (e) => {
    e.preventDefault();
    if (!token || token.length !== 6) {
      toast.error('Please enter a valid 6-digit code.');
      return;
    }

    setLoading(true);
    try {
      const response = await authService.confirm2FA({ token });
      if (response.data?.status === 'success') {
        toast.success('2FA has been successfully enabled!');
        // Update user context to show 2FA is active
        setAdmin((prev) => prev ? { ...prev, twoFactorEnabled: true } : null);
        setStep(3);
        if (onSuccess) onSuccess();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Invalid code. Verification failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-amber-200/80 shadow-sm max-w-md w-full">
      <div className="text-center space-y-4">
        <h3 className="text-lg font-serif font-semibold text-gray-900">
          Two-Factor Authentication (2FA) Setup
        </h3>
        <p className="text-xs text-gray-500 font-sans">
          Protect your account with an extra layer of security. Verify logins with a code from your mobile authenticator app.
        </p>

        {step === 1 && (
          <div className="pt-4">
            <button
              onClick={handleStartSetup}
              disabled={loading}
              className="px-6 py-2.5 bg-amber-900 hover:bg-amber-800 text-amber-100 text-xs font-bold uppercase tracking-widest rounded-md transition shadow-xs disabled:opacity-50"
            >
              {loading ? 'Generating...' : 'Start 2FA Setup'}
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 pt-2">
            <div className="flex justify-center border border-amber-100 p-3 rounded-lg bg-amber-50/20 max-w-[200px] mx-auto">
              {qrCode ? (
                <img src={qrCode} alt="Scan this barcode" className="w-full h-auto" />
              ) : (
                <LoadingSpinner size="small" />
              )}
            </div>

            <div className="text-left text-xs text-gray-600 space-y-2 bg-slate-50 p-3.5 rounded-lg font-sans leading-relaxed">
              <p className="font-semibold text-slate-800">Instructions:</p>
              <p>1. Open Google Authenticator or Microsoft Authenticator on your mobile phone.</p>
              <p>2. Scan the barcode image above.</p>
              <p>3. If you cannot scan the barcode, enter this key manually:</p>
              <p className="font-mono text-amber-900 select-all font-bold text-center bg-amber-50 py-1 rounded-sm tracking-wider">
                {secret}
              </p>
            </div>

            <form onSubmit={handleVerifyConfirm} className="space-y-3 pt-2">
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider text-left">
                Enter 6-Digit Authenticator Code:
              </label>
              <input
                type="text"
                maxLength={6}
                required
                value={token}
                onChange={(e) => setToken(e.target.value.replace(/\D/g, ''))}
                placeholder="123456"
                className="w-full text-center py-2.5 border border-amber-300 rounded-md focus:ring-1 focus:ring-amber-500 font-mono text-lg tracking-widest outline-none bg-white"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-amber-900 hover:bg-amber-800 text-amber-100 text-xs font-bold uppercase tracking-widest rounded-md transition shadow-sm"
              >
                {loading ? 'Verifying...' : 'Verify and Enable'}
              </button>
            </form>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3 pt-4">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto text-2xl">
              ✓
            </div>
            <p className="text-sm font-semibold text-gray-900 font-sans">
              2FA Security Setup Active
            </p>
            <p className="text-xs text-gray-500 leading-relaxed font-sans">
              Your account is now fully protected. You will be prompted for a verification code next time you login.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TwoFactorSetup;
