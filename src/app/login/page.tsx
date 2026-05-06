'use client';

import { login } from '@/actions/auth';
import Link from 'next/link';
import { useActionState } from 'react';

export const dynamic = 'force-dynamic';

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(login, undefined);

  return (
    <div className="auth-page">
      <div className="auth-card animate-in">
        <h1 className="auth-title">Welcome back</h1>
        <p className="auth-subtitle">Sign in to your ShopVibe account</p>

        <form action={formAction} className="auth-form">
          {state?.error && <div className="form-error">{state.error}</div>}

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email</label>
            <input type="email" name="email" id="email" className="form-input" placeholder="you@example.com" required />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <input type="password" name="password" id="password" className="form-input" placeholder="••••••••" required />
          </div>

          <button type="submit" className="btn btn-primary btn-lg" disabled={isPending} id="login-btn">
            {isPending ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p className="auth-link">
          Don&apos;t have an account? <Link href="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
