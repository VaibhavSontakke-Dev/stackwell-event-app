import { useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import SideBarToggle from './components/SideBarToggle.jsx';
import SideTabs from './components/SideTabs.jsx';
import { EMPTY_FORM } from './hooks/useGuestForm.js';
import { useMediaQuery } from './hooks/useMediaQuery.js';
import ListPage from './pages/ListPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';

const SIDE_BAR_KEY = 'sideBarHidden';

// Phones and tablets may hide the side bar; laptops always show it. A sideways
// tablet is as wide as a laptop, so touch-first devices are included at any width.
const CAN_HIDE_SIDE_BAR = '(width < 64rem), (pointer: coarse)';

// Storage can be blocked by browser settings; the toggle should still work then.
function readHidden() {
  try {
    return localStorage.getItem(SIDE_BAR_KEY) === 'true';
  } catch {
    return false;
  }
}

function saveHidden(hidden) {
  try {
    localStorage.setItem(SIDE_BAR_KEY, String(hidden));
  } catch {
    // Not remembered on this device.
  }
}

export default function App() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [prefersHidden, setPrefersHidden] = useState(readHidden);
  const canHide = useMediaQuery(CAN_HIDE_SIDE_BAR);
  const sideBarHidden = canHide && prefersHidden;
  const toggleRef = useRef(null);
  const toggled = useRef(false);

  // Hiding and showing swap one button for the other, so move focus along with it.
  useEffect(() => {
    if (toggled.current) toggleRef.current?.focus();
    toggled.current = false;
  }, [sideBarHidden]);

  function toggleSideBar() {
    toggled.current = true;
    saveHidden(!sideBarHidden);
    setPrefersHidden(!sideBarHidden);
  }

  const toggle = canHide && (
    <SideBarToggle ref={toggleRef} hidden={sideBarHidden} onClick={toggleSideBar} />
  );

  return (
    <div className="flex min-h-dvh">
      {!sideBarHidden && <SideTabs toggle={toggle} />}
      <div className="flex min-w-0 flex-1 flex-col">
        {sideBarHidden && <div className="sticky top-2 z-5 ml-2 w-fit">{toggle}</div>}
        <main
          className={`grid flex-1 px-3 pb-5 sm:px-6 lg:px-8 ${
            sideBarHidden ? 'pt-3' : 'pt-5'
          }`}
        >
          <Routes>
            <Route
              path="/register"
              element={
                <RegisterPage form={form} setForm={setForm} sideBarHidden={sideBarHidden} />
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
