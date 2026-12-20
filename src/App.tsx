import { HashRouter, NavLink, Route, Routes } from 'react-router-dom';
import { useI18n } from './lib/i18n';
import { useProgress } from './lib/progress';
import Home from './pages/Home';
import Hangul from './pages/Hangul';
import Lesson from './pages/Lesson';
import Review from './pages/Review';
import Account from './pages/Account';
import Exam from './pages/Exam';
import Courses from './pages/Courses';
import Audio from './pages/Audio';
import Stories from './pages/Stories';
import StoryReader from './pages/StoryReader';
import CourseSoon from './pages/CourseSoon';
import { useCourse } from './lib/course';
import { backend } from './lib/backend';
import { AuthForm } from './components/AuthForm';
import { Card } from './components/ui';
import { PinyinToggle } from './lib/pinyin';

export default function App() {
  const { t, tx, lang, setLang } = useI18n();
  const { dueCount, user, authReady, sessionExpired } = useProgress();
  const { course } = useCourse();
  const home = course.ready ? <Home /> : <CourseSoon course={course} />;
  // lessons and exams are for signed-in students only; the progress of an expired session stays in the browser and is merged back after login
  if (backend && !user) {
    return (
      <>
        <header className="top">
          <span className="brand">🌸 AstEr</span>
          <div className="lang" role="group" aria-label="Language">
            {(['ru', 'en', 'kk', 'tr'] as const).map((l) => (
              <button type="button" key={l} className={lang === l ? 'active' : ''} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
            ))}
          </div>
        </header>
        <main className="page">
          <div className="stack">
            <h1>{tx({ ru: 'Вход', en: 'Sign in', kk: 'Кіру', tr: 'Giriş' })}</h1>
            {!authReady ? (
              <p className="muted">…</p>
            ) : (
              <Card>
                <p>
                  {sessionExpired
                    ? tx({
                        ru: 'Сессия закончилась. Войди снова — твой прогресс сохранён и вернётся после входа.',
                        en: 'Your session has ended. Sign in again — your progress is saved and will come back after you sign in.',
                        kk: 'Сессия аяқталды. Қайта кір — прогресің сақталған, кіргеннен кейін қайтады.',
                        tr: 'Oturum sona erdi. Tekrar giriş yap — ilerlemen saklandı ve girişten sonra geri gelecek.',
                      })
                    : tx({
                        ru: 'Уроки и экзамены доступны после входа в аккаунт.',
                        en: 'Lessons and exams are available after you sign in.',
                        kk: 'Сабақтар мен емтихандар аккаунтқа кіргеннен кейін қолжетімді.',
                        tr: 'Dersler ve sınavlar giriş yaptıktan sonra açılır.',
                      })}
                </p>
                <AuthForm />
              </Card>
            )}
          </div>
        </main>
      </>
    );
  }
  return (
    <HashRouter>
      <header className="top">
        <NavLink to="/" className="brand">🌸 AstEr</NavLink>
        <NavLink to="/courses" className="course-chip" aria-label={t('chooseCourse')}>
          <span>{course.flag}</span> {course.native} <span className="caret">▾</span>
        </NavLink>
        <PinyinToggle />
        <div className="lang" role="group" aria-label="Language">
          {(['ru', 'en', 'kk', 'tr'] as const).map((l) => (
            <button type="button" key={l} className={lang === l ? 'active' : ''} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
          ))}
        </div>
      </header>
      <main className="page">
        <Routes>
          <Route path="/" element={home} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/hangul" element={<Hangul />} />
          <Route path="/lesson/:id" element={<Lesson />} />
          <Route path="/exam/:id" element={<Exam />} />
          <Route path="/audio" element={<Audio />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/stories/:lang/:id" element={<StoryReader />} />
          <Route path="/review" element={<Review />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={home} />
        </Routes>
      </main>
      <nav className="tabbar" aria-label="Main">
        <NavLink to="/" end><span>🏠</span>{t('home')}</NavLink>
        {course.id !== 'chinese' && <NavLink to="/hangul"><span className="ko">한</span>{t('hangul')}</NavLink>}
        {course.id === 'chinese' && <NavLink to="/audio"><span>🎧</span>{tx({ ru: 'Аудио', en: 'Audio', kk: 'Аудио', tr: 'Ses' })}</NavLink>}
        <NavLink to="/stories"><span>📖</span>{tx({ ru: 'Рассказы', en: 'Stories', kk: 'Әңгімелер', tr: 'Hikâyeler' })}</NavLink>
        <NavLink to="/review"><span>🃏{dueCount > 0 && <i className="badge">{dueCount}</i>}</span>{t('review')}</NavLink>
        <NavLink to="/account"><span>👤</span>{t('account')}</NavLink>
      </nav>
    </HashRouter>
  );
}
