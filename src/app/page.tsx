'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FiLogOut } from 'react-icons/fi';
import buttonStyles from '../styles/components/Button.module.css';
import cardStyles from '../styles/components/Card.module.css';
import layoutStyles from '../styles/components/Layout.module.css';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      router.push('/login');
    } else {
      router.push('/dashboard');
    }
  }, [router]);

  return (
    <div className={layoutStyles.authContainer}>
      <div className={layoutStyles.authWrapper}>
        <div className={cardStyles.card}>
          <div className={layoutStyles.authHeader}>
            <h1 className={layoutStyles.authTitle}>Welcome to Synapse</h1>
            <p className={layoutStyles.authSubtitle}>You are logged in!</p>
          </div>
          <button
            onClick={() => {
              localStorage.removeItem('token');
              router.push('/login');
            }}
            className={`${buttonStyles.btn} ${buttonStyles.neon} ${buttonStyles.large}`}
          >
            <FiLogOut />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}