import { useI18n } from '../lib/i18n';
import { useProgress } from '../lib/progress';
import { backend } from '../lib/backend';
import { Card } from '../components/ui';
import { AuthForm } from '../components/AuthForm';

export default function Account() {
  const { t } = useI18n();
  const { user, syncing, signOut } = useProgress();

  return (
    <div className="stack">
      <h1>{t('account')}</h1>
      {!backend && (
        <Card>
          <p>{t('localMode')}</p>
          <p className="muted">{t('cloudOff')}</p>
        </Card>
      )}
      {backend && user && (
        <Card>
          <p>{t('loggedAs')} <b>{user.email}</b></p>
          <p className="muted">{syncing ? '…' : t('cloudOn')}</p>
          <button type="button" className="btn" onClick={() => void signOut()}>{t('signOut')}</button>
        </Card>
      )}
      {backend && !user && (
        <Card>
          <AuthForm />
        </Card>
      )}
    </div>
  );
}
