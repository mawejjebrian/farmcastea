'use client';

import Script from 'next/script';
import { useCallback, useState } from 'react';
import { signUp } from '@/app/auth/actions';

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

export function SignUpForm() {
  const [token, setToken] = useState('');
  const [status, setStatus] = useState('Complete the security check to create your account.');
  const renderCaptcha = useCallback(() => {
    const target = document.getElementById('farmcast-turnstile');
    if (!target || !window.turnstile || target.dataset.rendered === 'true') return;
    target.dataset.rendered = 'true';
    window.turnstile.render(target, {
      sitekey: '0x4AAAAAAGtjwlWTDJMN8yCr',
      theme: 'light',
      callback: (value) => { setToken(value); setStatus('Security check complete.'); },
      'expired-callback': () => { setToken(''); setStatus('Security check expired. Please verify again.'); },
      'error-callback': () => { setToken(''); setStatus('Security verification could not load. Refresh the page and try again.'); },
    });
  }, []);

  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={renderCaptcha} />
      <form action={signUp} className="auth-form">
        <h2>Create an account</h2><p>Start with your farmer profile.</p>
        <label>Full name<input name="name" autoComplete="name" required minLength={2} maxLength={100}/></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
        <label>Password<input name="password" type="password" autoComplete="new-password" required minLength={8}/></label>
        <input type="hidden" name="captchaToken" value={token}/>
        <div><span className="captcha-help">SECURITY VERIFICATION</span><div className="turnstile-box" id="farmcast-turnstile"/></div>
        <button type="submit" disabled={!token}>Create account <span>→</span></button>
        <small aria-live="polite">{status} We will send an email confirmation link. Never share your password.</small>
      </form>
    </>
  );
}
