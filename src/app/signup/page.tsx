'use client';

import { signup } from '@/actions/auth';
import Link from 'next/link';
import { useActionState } from 'react';

export default function SignupPage() {
  const [state, formAction, isPending] = useActionState(signup, undefined);

  return (
    <div className="auth-page">
      <div className="auth-card animate-in">
        <h1 className="auth-title">Create account</h1>
        <p className="auth-subtitle">Join ShopVibe and start shopping</p>

        <form action={formAction} className="auth-form">
          {state?.error && <div className="form-error">{state.error}</div>}

          <div className="form-group">
            <label className="form-label" htmlFor="name">Full name</label>
            <input type="text" name="name" id="name" className="form-input" placeholder="John Doe" required />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email</label>
            <input type="email" name="email" id="email" className="form-input" placeholder="you@example.com" required />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <input type="password" name="password" id="password" className="form-input" placeholder="Min 6 characters" required minLength={6} />
          </div>

          <button type="submit" className="btn btn-primary btn-lg" disabled={isPending} id="signup-btn">
            {isPending ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="auth-link">
          Already have an account? <Link href="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
