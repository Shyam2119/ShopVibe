'use client';

import { signOut } from 'next-auth/react';

export default function SignOutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: '/' })}
      className="nav-link"
      id="sign-out-btn"
      style={{ background: 'none', border: 'none' }}
    >
      Sign out
    </button>
  );
}
