import Link from 'next/link';
import { signIn, signUp } from '@/app/auth/actions';

type Props = { searchParams: Promise<{ error?: string; message?: string }> };

const errors: Record<string, string> = {
  missing: 'Enter your email and password.',
  credentials: 'We could not sign you in. Check your details and try again.',
  validation: 'Check your name, email and password. Passwords must be at least 8 characters.',
  signup: 'We could not create the account. Check the details or try signing in.',
  confirmation: 'The email confirmation link could not be verified. Request a new link and try again.',
};
const messages: Record<string, string> = {
  'check-email': 'Account request received. Check your email to confirm your address before signing in.',
  'signed-out': 'You have been signed out.',
};

export default async function LoginPage({ searchParams }: Props) {
  const params = await searchParams;
  return (
    <main className="auth-page">
      <div className="auth-brand"><Link href="/">FARMCAST <span>EA</span></Link><small>CLIMATE INTELLIGENCE FOR EAST AFRICAN AGRICULTURE</small></div>
      <section className="auth-intro"><span className="eyebrow dark">FARMER & PARTNER ACCESS</span><h1>Your farm information.<br/><em>Your decisions.</em></h1><p>Sign in to your secure FARMCAST EA workspace, or create an account to start keeping your farm and field records together.</p></section>
      {params.error && <p className="form-notice error" role="alert">{errors[params.error] ?? 'Something went wrong. Please try again.'}</p>}
      {params.message && <p className="form-notice success" role="status">{messages[params.message] ?? 'Request completed.'}</p>}
      <div className="auth-forms">
        <form action={signIn} className="auth-form">
          <h2>Welcome back</h2><p>Sign in to your account.</p>
          <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
          <label>Password<input name="password" type="password" autoComplete="current-password" required/></label>
          <button type="submit">Sign in <span>→</span></button>
        </form>
        <form action={signUp} className="auth-form">
          <h2>Create an account</h2><p>Start with your farmer profile.</p>
          <label>Full name<input name="name" autoComplete="name" required minLength={2} maxLength={100}/></label>
          <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
          <label>Password<input name="password" type="password" autoComplete="new-password" required minLength={8}/></label>
          <button type="submit">Create account <span>→</span></button>
          <small>We will send an email confirmation link. Never share your password.</small>
        </form>
      </div>
      <p className="auth-back"><Link href="/">← Back to FARMCAST EA</Link> · <Link href="https://farmcastea.com/regional/#account">Use the existing farmer account portal</Link></p>
    </main>
  );
}
