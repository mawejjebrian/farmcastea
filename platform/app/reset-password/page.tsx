import Link from 'next/link';
import { updatePassword } from '@/app/auth/actions';
export default async function ResetPasswordPage({searchParams}:{searchParams:Promise<{error?:string}>}) {
 const {error}=await searchParams;
 return <main className="auth-page auth-single"><section className="auth-main"><Link href="/login" className="auth-brand"><span className="auth-brand-mark">F</span><span className="auth-brand-copy"><strong>FARMCAST <i>EA</i></strong><small>CLIMATE INTELLIGENCE</small></span></Link><div className="auth-main-heading"><span className="auth-kicker light">SECURE ACCOUNT</span><h2>Set a new password</h2><p>Choose a new password for your FARMCAST EA account.</p></div>{error && <p className="form-notice error" role="alert">{error==='validation'?'Use at least 8 characters.':'Your reset session may have expired. Request a new link.'}</p>}<form action={updatePassword} className="auth-form"><label>New password<input name="password" type="password" autoComplete="new-password" minLength={8} required/></label><button type="submit">Update password <span>→</span></button></form><p className="auth-mode-switch"><Link href="/login">Back to sign in</Link></p></section></main>;
}
