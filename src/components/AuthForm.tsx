import { useState } from 'react';
import type { FormEvent } from 'react';
import { useI18n } from '../lib/i18n';
import { backend } from '../lib/backend';

/** Sign-in / sign-up form shared by the login screen and the account page. */
export function AuthForm() {
  const { t } = useI18n();
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!backend) return;
    setBusy(true);
    setMsg('');
    const res = mode === 'in' ? await backend.signIn(email, password) : await backend.signUp(email, password);
    setBusy(false);
    if (res.error) setMsg(res.error);
    else if ('needsConfirm' in res && res.needsConfirm) setMsg(t('checkMail'));
  };

  return (
    <>
      <div className="tabs">
        <button type="button" className={mode === 'in' ? 'active' : ''} onClick={() => setMode('in')}>{t('signIn')}</button>
        <button type="button" className={mode === 'up' ? 'active' : ''} onClick={() => setMode('up')}>{t('signUp')}</button>
      </div>
      <form onSubmit={submit} className="form">
        <label>{t('email')}<input className="input" type="text" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label>{t('password')}<input className="input" type="password" required minLength={6} autoComplete={mode === 'in' ? 'current-password' : 'new-password'} value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        <button className="btn primary" disabled={busy}>{mode === 'in' ? t('signIn') : t('signUp')}</button>
        {msg && <p className="notice" role="alert">{msg}</p>}
      </form>
    </>
  );
}
