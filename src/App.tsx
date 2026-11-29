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
import CourseSoon from './pages/CourseSoon';
import { useCourse } from './lib/course';

export default function App() {
  const { t, tx, lang, setLang } = useI18n();
  const { dueCount } = useProgress();
  const { course } = useCourse();
  const home = course.ready ? <Home /> : <CourseSoon course={course} />;
  return (
    <HashRouter>
      <header className="top">
        <NavLink to="/" className="brand">🌸 AstEr</NavLink>
        <NavLink to="/courses" className="course-chip" aria-label={t('chooseCourse')}>
          <span>{course.flag}</span> {course.native} <span className="caret">▾</span>
        </NavLink>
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
          <Route path="/review" element={<Review />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={home} />
        </Routes>
      </main>
      <nav className="tabbar" aria-label="Main">
        <NavLink to="/" end><span>🏠</span>{t('home')}</NavLink>
        {course.id !== 'chinese' && <NavLink to="/hangul"><span className="ko">한</span>{t('hangul')}</NavLink>}
        {course.id === 'chinese' && <NavLink to="/audio"><span>🎧</span>{tx({ ru: 'Аудио', en: 'Audio', kk: 'Аудио', tr: 'Ses' })}</NavLink>}
        <NavLink to="/review"><span>🃏{dueCount > 0 && <i className="badge">{dueCount}</i>}</span>{t('review')}</NavLink>
        <NavLink to="/account"><span>👤</span>{t('account')}</NavLink>
      </nav>
    </HashRouter>
  );
}
