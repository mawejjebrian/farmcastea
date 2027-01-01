import Link from 'next/link';
import AuthPanel from './auth-panel';
type Props = { searchParams: Promise<{ error?: string; message?: string }> };
const errors: Record<string,string> = { missing:'Enter your email and password.',credentials:'We could not sign you in. Check your details and try again.',validation:'Check your name, email and password. Passwords must be at least 8 characters.',captcha:'Complete the security check before continuing.',signup:'We could not create the account. Check the details or try signing in.',confirmation:'The email confirmation link could not be verified. Request a new link and try again.',recovery:'We could not send a password reset email. Check the address and try again.' };
const messages: Record<string,string> = { 'check-email':'Account request received. Check your email to confirm your address before signing in.','signed-out':'You have been signed out.','reset-sent':'If an account exists for that email, a password reset link has been sent.' };
export default async function LoginPage({searchParams}:Props) {
 const params=await searchParams;
 return <main className="auth-page auth-signin-first">
  <header className="auth-header"><Link href="/login" className="auth-brand"><span className="auth-brand-mark">F</span><span className="auth-brand-copy"><strong>FARMCAST <i>EA</i></strong><small>CLIMATE INTELLIGENCE</small></span></Link><span className="auth-header-link">EAST AFRICA</span></header>
  <div className="auth-layout">
   <section className="auth-story"><div className="auth-story-content"><span className="auth-kicker"><span className="auth-kicker-dot"/> FARMER WORKSPACE</span><h1>Your farm.<br/><em>Your intelligence.</em></h1><div className="auth-story-visual" aria-hidden="true"><div className="auth-sun"/><div className="auth-hill auth-hill-back"/><div className="auth-hill auth-hill-front"/><div className="auth-crop-row crop-row-one"><i/><i/><i/><i/><i/><i/><i/></div><div className="auth-crop-row crop-row-two"><i/><i/><i/><i/><i/><i/><i/></div><div className="auth-visual-caption"><span>FARMCAST EA</span><strong>Climate intelligence for agriculture.</strong></div></div></div><span className="auth-story-foot">FARMCAST EA · BUILT FOR EAST AFRICAN AGRICULTURE</span></section>
   <section className="auth-main"><div className="auth-main-heading"><span className="auth-kicker light">SECURE ACCESS</span><h2>Sign in</h2><p>Continue to your farm workspace.</p></div>
    {params.error && <p className="form-notice error" role="alert">{errors[params.error]??'Something went wrong. Please try again.'}</p>}
    {params.message && <p className="form-notice success" role="status">{messages[params.message]??'Request completed.'}</p>}
    <AuthPanel />
    <p className="auth-privacy">Your account and farm records stay protected.</p>
   </section>
  </div>
 </main>;
}
