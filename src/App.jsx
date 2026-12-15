import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import SideTabs from './components/SideTabs.jsx';
import { EMPTY_FORM } from './hooks/useGuestForm.js';
import { useMediaQuery } from './hooks/useMediaQuery.js';
import { useUser } from './hooks/useUser.js';
import ListPage from './pages/ListPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';

// Matches the lg: breakpoint in SideTabs, below which the expanded bar covers the page.
const SIDE_BAR_COVERS_PAGE = '(width < 64rem)';

export default function App() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [user, setUser] = useUser();
  // Deliberately not remembered: the side bar starts collapsed on every load.
  const [expanded, setExpanded] = useState(false);
  const coversPage = useMediaQuery(SIDE_BAR_COVERS_PAGE);

  useEffect(() => {
    if (!expanded || !coversPage) return;
    const closeOnEscape = (event) => event.key === 'Escape' && setExpanded(false);
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [expanded, coversPage]);

  return (
    <div className="flex min-h-dvh">
      <SideTabs
        expanded={expanded}
        onToggle={() => setExpanded(!expanded)}
        // Where the bar covers the page, choosing a tab reveals the chosen page.
        onNavigate={() => coversPage && setExpanded(false)}
        user={user}
        onLogout={() => setUser(null)}
      />
      <main className="grid min-w-0 flex-1 px-3 pt-5 pb-5 sm:px-6 lg:px-8">
        <Routes>
          <Route
            path="/register"
            element={<RegisterPage form={form} setForm={setForm} sideBarExpanded={expanded} />}
          />
          <Route path="/list" element={<ListPage />} />
          {/* Optional: no other page checks whether anyone is logged in */}
          <Route
            path="/login"
            element={<LoginPage user={user} onLogin={setUser} onLogout={() => setUser(null)} />}
          />
          <Route path="*" element={<Navigate to="/register" replace />} />
        </Routes>
      </main>
    </div>
  );
}
