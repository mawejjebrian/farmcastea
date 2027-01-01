import Link from 'next/link';
import { requestPasswordReset } from '@/app/auth/actions';
export default async function ForgotPasswordPage({searchParams}:{searchParams:Promise<{error?:string}>}) {
 const {error}=await searchParams;
 return <main className="auth-page auth-single"><section className="auth-main"><Link href="/login" className="auth-brand"><span className="auth-brand-mark">F</span><span className="auth-brand-copy"><strong>FARMCAST <i>EA</i></strong><small>CLIMATE INTELLIGENCE</small></span></Link><div className="auth-main-heading"><span className="auth-kicker light">ACCOUNT RECOVERY</span><h2>Forgot password?</h2><p>Enter your account email to receive a secure reset link.</p></div>{error && <p className="form-notice error" role="alert">{error==='missing'?'Enter your email address.':'We could not send the reset email. Please try again.'}</p>}<form action={requestPasswordReset} className="auth-form"><label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254}/></label><button type="submit">Send reset link <span>→</span></button></form><p className="auth-mode-switch"><Link href="/login">Back to sign in</Link></p></section></main>;
}
