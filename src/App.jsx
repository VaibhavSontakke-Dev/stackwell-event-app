import { useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import SideBarToggle from './components/SideBarToggle.jsx';
import SideTabs from './components/SideTabs.jsx';
import { EMPTY_FORM } from './hooks/useGuestForm.js';
import { useMediaQuery } from './hooks/useMediaQuery.js';
import { useUser } from './hooks/useUser.js';
import ListPage from './pages/ListPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import { logout, onLoginExpired } from './services/api.js';

// Phones and tablets show only the toggle button until the side bar is opened. A sideways
// tablet is as wide as a laptop, so touch-first devices are included at any width.
const PHONE_OR_TABLET = '(width < 64rem), (pointer: coarse)';

export default function App() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [user, setUser] = useUser();
  const [loginExpired, setLoginExpired] = useState(false);
  // Deliberately not remembered: the side bar starts collapsed on every load.
  const [expanded, setExpanded] = useState(false);
  const compact = useMediaQuery(PHONE_OR_TABLET);
  const toggleRef = useRef(null);
  const toggled = useRef(false);

  function toggleSideBar() {
    toggled.current = true;
    setExpanded(!expanded);
  }

  // On phones and tablets the open side bar has its own toggle, so move focus along with it.
  useEffect(() => {
    if (toggled.current) toggleRef.current?.focus();
    toggled.current = false;
  }, [expanded]);

  useEffect(() => {
    if (!expanded || !compact) return;
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return;
      toggled.current = true;
      setExpanded(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [expanded, compact]);

  // Unlike logging out, this keeps a half-filled form for after the next login.
  useEffect(() =>
    onLoginExpired(() => {
      setLoginExpired(true);
      setExpanded(false);
      setUser(null);
    }),
  );

  // The address is kept, so logging in opens the page that was asked for.
  if (!user) {
    return (
      <main className="min-h-dvh px-3 py-5 sm:px-6">
        <LoginPage expired={loginExpired} onLogin={setUser} />
      </main>
    );
  }

  function logOut() {
    logout();
    setLoginExpired(false);
    setUser(null);
    setForm(EMPTY_FORM);
    setExpanded(false);
  }

  return (
    <div className="flex min-h-dvh">
      {(!compact || expanded) && (
        <SideTabs
          compact={compact}
          expanded={expanded}
          toggleRef={toggleRef}
          onToggle={toggleSideBar}
          // Where the bar covers the page, choosing a tab reveals the chosen page.
          onNavigate={() => compact && setExpanded(false)}
          user={user}
          onLogout={logOut}
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        {compact && (
          <div className="sticky top-2 z-5 ml-2 w-fit rounded-lg border border-slate-200 bg-white shadow-sm">
            <SideBarToggle
              ref={expanded ? undefined : toggleRef}
              expanded={expanded}
              onClick={toggleSideBar}
            />
          </div>
        )}
        <main className={`grid flex-1 px-3 pb-5 sm:px-6 lg:px-8 ${compact ? 'pt-3' : 'pt-5'}`}>
          <Routes>
            <Route
              path="/register"
              element={
                <RegisterPage
                  form={form}
                  setForm={setForm}
                  compact={compact}
                  showLogo={compact || !expanded}
                />
              }
            />
            <Route path="/list" element={<ListPage />} />
            <Route path="*" element={<Navigate to="/register" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
