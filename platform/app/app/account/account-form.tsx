'use client';

import { useActionState } from 'react';
import { useWorkspaceLanguage } from '../workspace-language';
import { updateProfileAction, type AccountState } from './actions';
const initial: AccountState = {};

export default function AccountForm({ displayName, language }: { displayName: string; language: string }) {
  const [state, action, pending] = useActionState(updateProfileAction, initial);
  const { setLanguage } = useWorkspaceLanguage();
  return <form action={action} className="account-edit-form">
    <label>Display name<input name="display_name" defaultValue={displayName} required minLength={2} maxLength={100}/></label>
    <label>Preferred assistant language<select name="preferred_language" defaultValue={['en', 'lg', 'sw'].includes(language) ? language : 'en'} onChange={(event) => setLanguage(event.target.value as 'en' | 'lg' | 'sw')}><option value="en">English</option><option value="lg">Luganda</option><option value="sw">Kiswahili</option></select></label>
    {state.error && <p className="form-feedback error" role="alert">{state.error}</p>}
    {state.success && <p className="form-feedback success" role="status">{state.success}</p>}
    <button type="submit" disabled={pending}>{pending ? 'Saving profile…' : 'Save profile'} <span>→</span></button>
  </form>;
}
