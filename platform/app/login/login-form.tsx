'use client';

import Script from 'next/script';
import { useCallback, useState } from 'react';
import { signIn } from '@/app/auth/actions';

declare global {
  interface Window {
    turnstile?: {
      render: (container: string | HTMLElement, options: {
        sitekey: string;
        callback: (token: string) => void;
        'expired-callback'?: () => void;
        'error-callback'?: () => void;
        theme?: 'light' | 'dark' | 'auto';
      }) => string;
    };
  }
}

export function LoginForm() {
  const [token, setToken] = useState('');
  const [status, setStatus] = useState('Complete the security check to sign in.');
  const renderCaptcha = useCallback(() => {
    const target = document.getElementById('farmcast-login-turnstile');
    if (!target || !window.turnstile || target.dataset.rendered === 'true') return;
    target.dataset.rendered = 'true';
    window.turnstile.render(target, {
      sitekey: '0x4AAAAAAGtjwlWTDJMN8yCr',
      theme: 'light',
      callback: (value) => { setToken(value); setStatus('Security check complete.'); },
      'expired-callback': () => { setToken(''); setStatus('Security check expired. Please verify again.'); },
      'error-callback': () => { setToken(''); setStatus('Security verification could not load. Refresh and try again.'); },
    });
  }, []);

  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={renderCaptcha} />
      <form action={signIn} className="auth-form">
        <h2>Welcome back</h2><p>Sign in to your account.</p>
        <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required/></label>
        <input type="hidden" name="captchaToken" value={token}/>
        <div><span className="captcha-help">SECURITY VERIFICATION</span><div className="turnstile-box" id="farmcast-login-turnstile"/></div>
        <div className="auth-form-actions"><button type="submit" disabled={!token}>Sign in <span>→</span></button><a href="/forgot-password">Forgot password?</a></div>
        <small aria-live="polite">{status} Never share your password.</small>
      </form>
    </>
  );
}
