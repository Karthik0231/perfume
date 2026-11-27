import React, { useState } from 'react';
import { ArrowLeft, Mail, ShieldCheck, X } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { authService } from '@/services/authService';
import { BRAND_INFO } from '@/data/brand';
import { AsyncActionContent } from '@/components/transitions/BrandLoader';

export const AuthModal: React.FC = () => {
  const { isOpen, view, pendingEmail, user, closeAuth, setView, setPendingEmail, setUser, logout } =
    useAuthStore();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  if (!isOpen) return null;

  const resetMessages = () => {
    setError('');
    setNotice('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    setLoading(true);
    try {
      const profile = await authService.login(email, password);
      setUser(profile);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleSendVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    setLoading(true);
    try {
      await authService.sendVerificationCode(email, fullName);
      setPendingEmail(email);
      setView('register-verify');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    setLoading(true);
    try {
      const profile = await authService.verifyAndCreateAccount(pendingEmail, fullName, code);
      setUser(profile);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleSendReset = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    setLoading(true);
    try {
      await authService.sendResetCode(email);
      setPendingEmail(email);
      setView('forgot-verify');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyReset = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    setLoading(true);
    try {
      await authService.verifyResetCode(code);
      setView('forgot-reset');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    setLoading(true);
    try {
      await authService.updatePassword(newPassword, confirmPassword);
      setNotice('Password updated. You can now sign in.');
      setView('login');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    resetMessages();
    setLoading(true);
    try {
      const profile = await authService.continueWithGoogle();
      setUser(profile);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Kundaroma Account"
    >
      <div className="glass-ui relative w-full max-w-md rounded-3xl border border-[#E9DCC6]/20 bg-[#050B14]/95 p-7 text-[#F6F1E7] shadow-2xl">
        <button
          type="button"
          onClick={closeAuth}
          aria-label="Close login modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 hover:border-[#D9A55B]"
        >
          <X className="h-4 w-4" />
        </button>

        {user ? (
          <div className="space-y-4 py-4">
            <p className="text-xs uppercase tracking-[0.25em] text-[#D9A55B]">My Account</p>
            <h2 className="font-editorial text-3xl">Welcome Back, {user.name}</h2>
            <p className="text-sm text-[#A3C4C7]">{user.email}</p>
            <button
              type="button"
              onClick={logout}
              className="mt-4 w-full rounded-full border border-[#E9DCC6]/30 py-3 text-xs uppercase tracking-[0.2em] hover:border-[#D9A55B] hover:text-[#D9A55B]"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#D9A55B]">
                {BRAND_INFO.monogram} · {BRAND_INFO.name}
              </p>
              <h2 className="font-editorial mt-1 text-3xl text-[#F6F1E7]">Welcome Back</h2>
              <p className="mt-1 text-xs text-[#A3C4C7]">Login to your account</p>
            </div>

            {(view === 'login' || view === 'register') && (
              <div className="mb-5 grid grid-cols-2 rounded-full border border-white/15 p-1 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    resetMessages();
                    setView('login');
                  }}
                  className={`rounded-full py-2 uppercase tracking-[0.18em] transition-colors ${view === 'login' ? 'bg-[#D9A55B] font-semibold text-[#050B14]' : 'text-[#E9DCC6]/70'
                    }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetMessages();
                    setView('register');
                  }}
                  className={`rounded-full py-2 uppercase tracking-[0.18em] transition-colors ${view === 'register'
                    ? 'bg-[#D9A55B] font-semibold text-[#050B14]'
                    : 'text-[#E9DCC6]/70'
                    }`}
                >
                  Register
                </button>
              </div>
            )}

            {error && (
              <p className="mb-4 rounded-xl border border-red-400/30 bg-red-500/10 px-3.5 py-2 text-xs text-red-200">
                {error}
              </p>
            )}
            {notice && (
              <p className="mb-4 rounded-xl border border-[#D9A55B]/30 bg-[#D9A55B]/10 px-3.5 py-2 text-xs text-[#E9DCC6]">
                {notice}
              </p>
            )}

            {view === 'login' && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[#E9DCC6]/75">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none focus:border-[#D9A55B]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[#E9DCC6]/75">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none focus:border-[#D9A55B]"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      resetMessages();
                      setView('forgot');
                    }}
                    className="text-xs text-[#A3C4C7] hover:text-[#D9A55B]"
                  >
                    Forgot password?
                  </button>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="min-h-[46px] w-full rounded-full bg-[#D9A55B] py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#050B14] transition-opacity disabled:opacity-60"
                >
                  <AsyncActionContent state={loading ? 'loading' : 'idle'} idleLabel="Login" />
                </button>
              </form>
            )}

            {view === 'register' && (
              <form onSubmit={handleSendVerification} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[#E9DCC6]/75">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none focus:border-[#D9A55B]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[#E9DCC6]/75">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none focus:border-[#D9A55B]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[#E9DCC6]/75">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none focus:border-[#D9A55B]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="min-h-[46px] w-full rounded-full bg-[#D9A55B] py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#050B14] disabled:opacity-60"
                >
                  <AsyncActionContent
                    state={loading ? 'loading' : 'idle'}
                    idleLabel="Send Verification Code"
                  />
                </button>
              </form>
            )}

            {view === 'register-verify' && (
              <form onSubmit={handleCreateAccount} className="space-y-4">
                <div className="flex items-center gap-3 rounded-xl border border-[#A3C4C7]/20 bg-[#0E3A47]/25 p-3 text-xs text-[#E9DCC6]">
                  <Mail className="h-4 w-4 shrink-0 text-[#D9A55B]" />
                  <span>We&apos;ve sent a 6-digit code to {pendingEmail} (demo: any 6 digits)</span>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[#E9DCC6]/75">
                    Verification Code
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    required
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="123456"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-center text-lg tracking-[0.4em] outline-none focus:border-[#D9A55B]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-[#D9A55B] py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#050B14]"
                >
                  {loading ? 'Creating...' : 'Create Account'}
                </button>
                <div className="flex justify-between text-xs text-[#A3C4C7]">
                  <button
                    type="button"
                    onClick={() => setView('register')}
                    className="inline-flex items-center gap-1 hover:text-[#F6F1E7]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Change email
                  </button>
                  <button
                    type="button"
                    onClick={() => setNotice(`Verification code resent to ${pendingEmail}.`)}
                    className="hover:text-[#F6F1E7]"
                  >
                    Resend code
                  </button>
                </div>
              </form>
            )}

            {view === 'forgot' && (
              <form onSubmit={handleSendReset} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[#E9DCC6]/75">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none focus:border-[#D9A55B]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-[#D9A55B] py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#050B14]"
                >
                  {loading ? 'Sending...' : 'Send Reset Code'}
                </button>
                <button
                  type="button"
                  onClick={() => setView('login')}
                  className="block w-full text-center text-xs text-[#A3C4C7] hover:text-[#F6F1E7]"
                >
                  Back to login
                </button>
              </form>
            )}

            {view === 'forgot-verify' && (
              <form onSubmit={handleVerifyReset} className="space-y-4">
                <p className="text-xs text-[#A3C4C7]">
                  Enter the 6-digit reset code sent to {pendingEmail}
                </p>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Reset Code"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-center text-lg tracking-[0.35em] outline-none focus:border-[#D9A55B]"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#D9A55B] py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#050B14]"
                >
                  Verify Code
                </button>
                <div className="flex justify-between text-xs text-[#A3C4C7]">
                  <button type="button" onClick={() => setView('forgot')}>
                    Change email
                  </button>
                  <button
                    type="button"
                    onClick={() => setNotice(`Reset code resent to ${pendingEmail}.`)}
                  >
                    Resend code
                  </button>
                </div>
              </form>
            )}

            {view === 'forgot-reset' && (
              <form onSubmit={handleUpdatePassword} className="space-y-4">
                <input
                  type="password"
                  required
                  placeholder="New Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none focus:border-[#D9A55B]"
                />
                <input
                  type="password"
                  required
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none focus:border-[#D9A55B]"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#D9A55B] py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#050B14]"
                >
                  Update Password
                </button>
              </form>
            )}

            <div className="my-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-white/35">
              <span className="h-px flex-1 bg-white/10" />
              OR
              <span className="h-px flex-1 bg-white/10" />
            </div>

            <button
              type="button"
              onClick={handleGoogle}
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-white/20 py-3 text-xs uppercase tracking-[0.18em] text-[#F6F1E7] hover:border-[#D9A55B]"
            >
              Continue with Google
            </button>

            <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-[#A3C4C7]/70">
              <ShieldCheck className="h-3.5 w-3.5 text-[#D9A55B]" />
              <span>{BRAND_INFO.authTagline}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
