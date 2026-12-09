import { useState, useEffect } from 'react';
import { Menu, LogOut } from 'lucide-react';
import { useIsMobile } from './components/ui/use-mobile';
import { SplashScreen } from './components/splash-screen';
import { LoginScreen } from './components/login-screen';
import { Sidebar } from './components/sidebar';
import { Dashboard } from './components/dashboard';
import { Grades } from './components/grades';
import { Schedule } from './components/schedule';
import { Homework } from './components/homework';
import { Library } from './components/library';
import { News } from './components/news';
import { Chat } from './components/chat';
import { JomiAI } from './components/jomi-ai';
import { TeacherDashboard } from './components/teacher-dashboard';
import { TeacherClasses } from './components/teacher-classes';
import { TeacherJournal } from './components/teacher-journal';
import { TeacherActivity } from './components/teacher-activity';
import { TeacherAI } from './components/teacher-ai';
import { AdminPanel } from './components/admin-panel';
import { type SessionUser, loadSession, saveSession, clearSession, getTeachers, getStudents } from './data/db';
import { getTheme, applyThemeCSSVars } from './data/theme';

// Apply theme CSS vars immediately on app start - for ALL users
applyThemeCSSVars(getTheme());

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [session, setSession] = useState<SessionUser|null>(null);
  const [currentView, setCurrentView] = useState('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [theme, setThemeState] = useState(getTheme);
  const isMobile = useIsMobile();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const s = loadSession(); if(s) setSession(s);
  }, []);

  useEffect(() => {
    const handler = () => setThemeState(getTheme());
    window.addEventListener('jomi-theme-change', handler);
    return () => window.removeEventListener('jomi-theme-change', handler);
  }, []);

  const handleLogin = (s: SessionUser) => { saveSession(s); setSession(s); setCurrentView('dashboard'); };
  const handleLogout = () => { clearSession(); setSession(null); setCurrentView('dashboard'); };

  if (showSplash) return <SplashScreen onDone={() => setShowSplash(false)} theme={theme}/>;
  if (!session) return <LoginScreen onLogin={handleLogin} theme={theme}/>;

  const teacher = session.role==='teacher' ? getTeachers().find(t=>t.id===(session as any).teacherId) : undefined;
  const student = session.role==='student' ? getStudents().find(s=>s.id===(session as any).studentId) : undefined;
  const userName = session.role==='admin' ? 'Администратор' : session.role==='teacher' ? teacher?.fullName??'Учитель' : student?.name??'Ученик';

  const navigate = (page: string) => { setCurrentView(page); setDrawerOpen(false); };

  const PAGE_TITLES: Record<string, string> = {
    dashboard:'Главная', grades:'Оценки', schedule:'Расписание', homework:'Домашка',
    library:'Библиотека', news:'Новости', chat:'Чат', ai:'JOMI AI',
    classes:'Классы', journal:'Журнал', 'ai-teacher':'ИИ Учителя', activity:'Активность',
    'admin-news':'Новости', 'admin-schedule':'Расписание', 'admin-theme':'Тема', 'admin-apikey':'API ключ',
  };

  const sidebar = (
    <Sidebar
      currentPage={currentView} onNavigate={navigate} onLogout={handleLogout}
      userName={userName} userRole={session.role}
      subtitle={session.role==='teacher' ? teacher?.subject : undefined}
      isCollapsed={isMobile ? false : isSidebarCollapsed} onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
    />
  );

  const content = (
    <>
      {session.role==='admin' && <AdminPanel currentPage={currentView}/>}
      {session.role==='student' && (<>
        {currentView==='dashboard' && <Dashboard userName={userName}/>}
        {currentView==='grades'    && <Grades/>}
        {currentView==='schedule'  && <Schedule/>}
        {currentView==='homework'  && <Homework/>}
        {currentView==='library'   && <Library/>}
        {currentView==='news'      && <News/>}
        {currentView==='chat'      && <Chat/>}
        {currentView==='ai'        && <JomiAI/>}
      </>)}
      {session.role==='teacher' && teacher && (<>
        {currentView==='dashboard'  && <TeacherDashboard teacherId={teacher.id}/>}
        {currentView==='classes'    && <TeacherClasses teacherId={teacher.id}/>}
        {currentView==='journal'    && <TeacherJournal teacherId={teacher.id}/>}
        {currentView==='ai-teacher' && <TeacherAI/>}
        {currentView==='activity'   && <TeacherActivity teacherId={teacher.id}/>}
        {currentView==='chat'       && <Chat/>}
      </>)}
    </>
  );

  // Desktop / laptop: sidebar on the left, as before
  if (!isMobile) {
    return (
      <div style={{ display:'flex', height:'100vh', overflow:'hidden', background: theme.pageBg }}>
        {sidebar}
        <div style={{ flex:1, minWidth:0, overflowY:'auto' }}>{content}</div>
      </div>
    );
  }

  // Phone: top bar + sidebar as a slide-in drawer
  const HEADER_H = 'calc(56px + env(safe-area-inset-top, 0px))';
  return (
    <div className="jomi-mobile" style={{ height:'100dvh', overflow:'hidden', background: theme.pageBg, position:'relative' }}>
      <header style={{
        position:'absolute', top:0, left:0, right:0, height: HEADER_H, zIndex:30,
        paddingTop:'env(safe-area-inset-top, 0px)', boxSizing:'border-box',
        background:`linear-gradient(90deg, ${theme.sidebarFrom}, ${theme.sidebarTo})`,
        display:'flex', alignItems:'center', gap:12, padding:'env(safe-area-inset-top, 0px) 12px 0',
        boxShadow:'0 2px 12px rgba(0,0,0,0.15)',
      }}>
        <button onClick={() => setDrawerOpen(true)} aria-label="Открыть меню"
          style={{ width:40, height:40, borderRadius:10, border:'none', background:'rgba(255,255,255,0.12)', color:'white', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', flexShrink:0 }}>
          <Menu size={22}/>
        </button>
        <span style={{ fontFamily:'Scripter, cursive', fontSize:22, color:'white', letterSpacing:2 }}>JOMI</span>
        <span style={{ color:'rgba(255,255,255,0.8)', fontSize:14, fontWeight:600, marginLeft:'auto', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
          {PAGE_TITLES[currentView] ?? ''}
        </span>
        <button onClick={handleLogout} aria-label="Выйти из аккаунта" title="Выйти"
          style={{ width:40, height:40, borderRadius:10, border:'none', background:'rgba(255,255,255,0.12)', color:'white', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', flexShrink:0 }}>
          <LogOut size={20}/>
        </button>
      </header>

      <div style={{ position:'absolute', top:HEADER_H, bottom:0, left:0, right:0, overflowY:'auto', WebkitOverflowScrolling:'touch' }}>
        {content}
      </div>

      {drawerOpen && (
        <div onClick={() => setDrawerOpen(false)}
          style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.4)', zIndex:40 }}/>
      )}
      <div style={{
        position:'fixed', top:0, left:0, bottom:0, zIndex:50,
        transform: drawerOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition:'transform 0.25s ease',
        boxShadow: drawerOpen ? '0 0 32px rgba(0,0,0,0.3)' : 'none',
      }}>
        {sidebar}
      </div>
    </div>
  );
}
