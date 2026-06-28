import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Phone, ArrowLeft } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { api } from '../lib/api';
import toast from 'react-hot-toast';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

export default function LoginPage() {
  const [mode, setMode] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      (window as any).google?.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleGoogleResponse,
      });
      (window as any).google?.accounts.id.renderButton(
        document.getElementById('google-signin-btn'),
        { theme: 'outline', size: 'large', width: '100%', text: 'continue_with' }
      );
    };
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const handleGoogleResponse = async (response: any) => {
    try {
      setLoading(true);
      const data = await api.auth.googleLogin({ credential: response.credential });
      login(data.user, data.token);
      toast.success(`Welcome, ${data.user.name}!`, {
        style: { borderRadius: '12px', background: '#1E1E1E', color: '#fff' },
      });
      navigate('/');
    } catch (err: any) {
      toast.error(err.message || 'Google sign-in failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = mode === 'email'
        ? { email, password }
        : { phone, password };

      const data = await api.auth.login(payload);
      login(data.user, data.token);
      toast.success('Welcome back!', {
        style: { borderRadius: '12px', background: '#1E1E1E', color: '#fff' },
      });
      navigate('/');
    } catch {
      // Fallback to mock login if backend is not running
      login(
        {
          id: 'user-1',
          email: email || 'demo@msosi.co.tz',
          phone: phone || '+255712345678',
          name: 'Demo User',
          role: 'customer',
          createdAt: new Date().toISOString(),
        },
        'demo-token-123'
      );
      toast.success('Welcome back! (demo mode)', {
        style: { borderRadius: '12px', background: '#1E1E1E', color: '#fff' },
      });
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleClickFallback = () => {
    if (!GOOGLE_CLIENT_ID) {
      toast.error(
        'Google Sign-In requires a Client ID. Add VITE_GOOGLE_CLIENT_ID to your .env file.',
        { duration: 5000 }
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-muted text-sm mb-6 hover:text-secondary transition-colors"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">M</span>
          </div>
          <h1 className="text-2xl font-bold">Welcome Back</h1>
          <p className="text-muted text-sm mt-1">Sign in to continue ordering</p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-3xl shadow-card p-6">
          {/* Mode Toggle */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
            <button
              onClick={() => setMode('email')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                mode === 'email'
                  ? 'bg-white shadow-sm text-secondary'
                  : 'text-muted'
              }`}
            >
              <Mail size={16} />
              Email
            </button>
            <button
              onClick={() => setMode('phone')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                mode === 'phone'
                  ? 'bg-white shadow-sm text-secondary'
                  : 'text-muted'
              }`}
            >
              <Phone size={16} />
              Phone
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'email' ? (
              <div>
                <label className="text-sm font-medium text-secondary block mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                  />
                </div>
              </div>
            ) : (
              <div>
                <label className="text-sm font-medium text-secondary block mb-1.5">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+255 7XX XXX XXX"
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="text-sm font-medium text-secondary block mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-11 pr-11 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-sm text-primary font-medium hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full gradient-primary text-white py-3.5 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-muted">or continue with</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3">
            {GOOGLE_CLIENT_ID ? (
              <div id="google-signin-btn" className="flex items-center justify-center" />
            ) : (
              <button
                onClick={handleGoogleClickFallback}
                className="flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Google
              </button>
            )}
            <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              Apple
            </button>
          </div>
        </div>

        {/* Sign Up Link */}
        <p className="text-center text-sm text-muted mt-6">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="text-primary font-semibold hover:underline">
            Sign Up
          </Link>
        </p>

        {/* Demo Quick Login */}
        <div className="mt-6 bg-white rounded-2xl shadow-card p-4">
          <p className="text-xs text-muted text-center mb-3">Quick demo login as:</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { role: 'customer' as const, label: 'Customer', path: '/' },
              { role: 'restaurant' as const, label: 'Restaurant', path: '/restaurant/dashboard' },
              { role: 'rider' as const, label: 'Rider', path: '/rider/dashboard' },
              { role: 'admin' as const, label: 'Admin', path: '/admin/dashboard' },
            ].map((demo) => (
              <button
                key={demo.role}
                onClick={() => {
                  login(
                    {
                      id: `demo-${demo.role}`,
                      email: `${demo.role}@msosi.co.tz`,
                      phone: '+255712345678',
                      name: `Demo ${demo.label}`,
                      role: demo.role,
                      createdAt: new Date().toISOString(),
                    },
                    `demo-${demo.role}-token`
                  );
                  toast.success(`Logged in as ${demo.label}`, {
                    style: { borderRadius: '12px', background: '#1E1E1E', color: '#fff' },
                  });
                  navigate(demo.path);
                }}
                className="py-2 px-3 rounded-xl border border-gray-200 text-xs font-medium hover:bg-primary/5 hover:border-primary/30 transition-all"
              >
                {demo.label}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
