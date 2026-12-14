import Link from 'next/link';
import { LoginForm } from '@/app/login/login-form';
import { SignUpForm } from '@/app/login/signup-form';
type Props = { searchParams: Promise<{ error?: string; message?: string }> };
const errors: Record<string,string> = { missing:'Enter your email and password.',credentials:'We could not sign you in. Check your details and try again.',validation:'Check your name, email and password. Passwords must be at least 8 characters.',captcha:'Complete the security check before creating your account.',signup:'We could not create the account. Check the details or try signing in.',confirmation:'The email confirmation link could not be verified. Request a new link and try again.' };
const messages: Record<string,string> = { 'check-email':'Account request received. Check your email to confirm your address before signing in.','signed-out':'You have been signed out.' };
export default async function LoginPage({searchParams}:Props) {
 const params=await searchParams;
 return <main className="auth-page">
  <header className="auth-header">
   <Link href="/" className="auth-brand"><span className="auth-brand-mark">F</span><span className="auth-brand-copy"><strong>FARMCAST <i>EA</i></strong><small>CLIMATE INTELLIGENCE FOR EAST AFRICAN AGRICULTURE</small></span></Link>
   <Link href="https://farmcastea.com/regional/" className="auth-header-link">Explore FARMCAST EA <span>↗</span></Link>
  </header>
  <div className="auth-layout">
   <section className="auth-story">
    <div className="auth-story-content">
     <span className="auth-kicker"><span className="auth-kicker-dot"/> FARMER ACCESS PORTAL</span>
     <h1>Grow with<br/>better <em>information.</em></h1>
     <p className="auth-story-lede">Your farm, your observations, your decisions — brought together in one simple workspace.</p>
     <div className="auth-story-visual" aria-hidden="true"><div className="auth-sun"/><div className="auth-hill auth-hill-back"/><div className="auth-hill auth-hill-front"/><div className="auth-crop-row crop-row-one"><i/><i/><i/><i/><i/><i/><i/></div><div className="auth-crop-row crop-row-two"><i/><i/><i/><i/><i/><i/><i/></div><div className="auth-visual-caption"><span>FARMCAST EA</span><strong>Knowledge for every growing season.</strong></div></div>
     <div className="auth-benefits">
      <div><span className="auth-benefit-icon">⌂</span><span><strong>Your farm records</strong><small>Keep your farm details organised.</small></span></div>
      <div><span className="auth-benefit-icon">⌁</span><span><strong>Climate awareness</strong><small>Connect observations with guidance.</small></span></div>
      <div><span className="auth-benefit-icon">↗</span><span><strong>Farmer-centred tools</strong><small>Make more informed decisions.</small></span></div>
     </div>
    </div>
    <span className="auth-story-foot">BUILT FOR EAST AFRICAN AGRICULTURE <span>·</span> FARMCAST EA</span>
   </section>
   <section className="auth-main">
    <div className="auth-main-heading"><span className="auth-kicker light">YOUR FARM WORKSPACE</span><h2>Welcome to<br className="auth-mobile-break"/> <em>your growing space.</em></h2><p>Sign in to continue, or create your free farmer account to get started.</p></div>
    {params.error && <p className="form-notice error" role="alert">{errors[params.error]??'Something went wrong. Please try again.'}</p>}
    {params.message && <p className="form-notice success" role="status">{messages[params.message]??'Request completed.'}</p>}
    <div className="auth-forms"><LoginForm/><SignUpForm/></div>
    <div className="auth-footer"><Link href="/">← Back to FARMCAST EA</Link><span>Already use the regional portal? <Link href="https://farmcastea.com/regional/#account">Open it here</Link></span></div>
    <p className="auth-privacy">Your account information is protected. Never share your password or verification details.</p>
   </section>
  </div>
 </main>;
}