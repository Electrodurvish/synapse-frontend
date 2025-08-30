// app/login/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { FiLogIn, FiUser, FiLock } from 'react-icons/fi';
import buttonStyles from '../../styles/components/Button.module.css';
import cardStyles from '../../styles/components/Card.module.css';
import inputStyles from '../../styles/components/Input.module.css';
import layoutStyles from '../../styles/components/Layout.module.css';
import toastStyles from '../../styles/components/Toast.module.css';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const router = useRouter();

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Redirect if user is already logged in
  useEffect(() => {
    if (localStorage.getItem('token')) {
      router.push('/dashboard');
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (!username.trim() || !password.trim()) {
      setError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        showToast('Logged in successfully!', 'success');
        setTimeout(() => router.push('/dashboard'), 1000);
      } else {
        setError(data.error || 'Login failed. Please check your username and password.');
        showToast('Login failed', 'error');
      }
    } catch (err) {
      console.error('Network or server error:', err);
      setError('Could not connect to the server. Please try again later.');
      showToast('Connection error', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={layoutStyles.authContainer}>
      <div className={layoutStyles.authWrapper}>
        <div className={`${cardStyles.card} ${cardStyles.glass}`}>
          {/* Header */}
          <div className={layoutStyles.authHeader}>
            <div className={layoutStyles.authLogo}>
              <FiUser className={layoutStyles.authLogoIcon} />
              <h1 className={layoutStyles.authTitle}>Welcome Back</h1>
            </div>
            <p className={layoutStyles.authSubtitle}>Sign in to your account</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className={`${layoutStyles.flex} ${layoutStyles.flexCol} ${layoutStyles.gap6}`}>
            <div className={layoutStyles.formGroup}>
              <label htmlFor="username" className={layoutStyles.label}>
                <FiUser className={layoutStyles.labelIcon} />
                Username
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                className={`${inputStyles.input} ${error && !username ? inputStyles.error : ''}`}
                required
                disabled={isLoading}
              />
            </div>

            <div className={layoutStyles.formGroup}>
              <label htmlFor="password" className={layoutStyles.label}>
                <FiLock className={layoutStyles.labelIcon} />
                Password
              </label>
              <div className={inputStyles.passwordContainer}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className={`${inputStyles.input} ${inputStyles.passwordInput} ${error && !password ? inputStyles.error : ''}`}
                  required
                  disabled={isLoading}
                />
                <button
                  type="button"
                  className={inputStyles.passwordToggle}
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  disabled={isLoading}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {error && (
              <div className={layoutStyles.errorMessage}>
                {error}
              </div>
            )}

            <button
              type="submit"
              className={`${buttonStyles.btn} ${buttonStyles.neon} ${buttonStyles.large} ${isLoading ? buttonStyles.loading : ''}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className={buttonStyles.spinner}></div>
                  Signing In...
                </>
              ) : (
                <>
                  <FiLogIn />
                  Sign In
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className={layoutStyles.authFooter}>
            <p className={layoutStyles.authFooterText}>
              Don't have an account?{' '}
              <Link href="/register" className={layoutStyles.authLink}>
                Create one here
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className={`${toastStyles.toast} ${toast.type === 'success' ? toastStyles.success : toastStyles.error}`}>
          <div className={toastStyles.content}>
            <span className={toastStyles.message}>{toast.message}</span>
            <button 
              className={toastStyles.closeButton}
              onClick={() => setToast(null)}
            >
              ×
            </button>
          </div>
          <div className={toastStyles.progressBar}></div>
        </div>
      )}
    </div>
  );
}