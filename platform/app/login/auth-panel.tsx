'use client';

import { useState } from 'react';
import { LoginForm } from './login-form';
import { SignUpForm } from './signup-form';

export default function AuthPanel() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  return <div className="auth-forms">
    {mode === 'signin' ? <>
      <LoginForm />
      <p className="auth-mode-switch">New to FARMCAST EA? <button type="button" onClick={() => setMode('signup')}>Create account</button></p>
    </> : <>
      <SignUpForm />
      <p className="auth-mode-switch">Already have an account? <button type="button" onClick={() => setMode('signin')}>Sign in</button></p>
    </>}
  </div>;
}
