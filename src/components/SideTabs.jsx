import { ClipboardList, LogIn, LogOut, UserPlus } from 'lucide-react';
import { NavLink } from 'react-router';
import SideBarToggle from './SideBarToggle.jsx';

const TABS = [
  { to: '/register', label: 'Register', Icon: UserPlus },
  { to: '/list', label: 'List', Icon: ClipboardList },
];

const ITEM =
  'flex h-13 w-full shrink-0 items-center gap-3 rounded-lg px-4 text-lg font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-accent';
const IDLE = 'text-ink-600 hover:bg-mist hover:text-brand-800';

// Collapsed, the label stays available to screen readers and as a tooltip.
function Tab({ to, label, Icon, expanded, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      title={expanded ? undefined : label}
      className={({ isActive }) => `${ITEM} ${isActive ? 'bg-brand-800 text-white' : IDLE}`}
    >
      {({ isActive }) => (
        <>
          <Icon
            className={`size-6 shrink-0 ${isActive ? 'text-accent' : ''}`}
            aria-hidden="true"
          />
          <span className={expanded ? '' : 'sr-only'}>{label}</span>
        </>
      )}
    </NavLink>
  );
}

// Collapsed: a slim rail of icons. Expanded: icons with labels. Laptops make room for
// the wider bar; on phones and tablets it opens over the page, so the form keeps its width.
export default function SideTabs({ expanded, onToggle, onNavigate, user, onLogout }) {
  return (
    <div className="w-17 shrink-0 lg:w-auto">
      {expanded && (
        <div
          className="fixed inset-0 z-5 animate-fade bg-brand-900/55 lg:hidden"
          onClick={onToggle}
          aria-hidden="true"
        />
      )}
      <nav
        aria-label="Main"
        className={`fixed top-0 left-0 z-5 flex h-dvh flex-col gap-2 overflow-x-hidden overflow-y-auto border-r border-slate-200 bg-white p-1.5 lg:sticky ${
          expanded ? 'w-56' : 'w-17'
        }`}
      >
        <SideBarToggle expanded={expanded} onClick={onToggle} />
        {expanded && (
          <img
            src="/stacwell-logo.webp"
            alt="Stacwell Rubber"
            width="384"
            height="131"
            className="mb-2 h-auto w-full px-2 short:hidden"
          />
        )}
        {TABS.map((tab) => (
          <Tab key={tab.to} {...tab} expanded={expanded} onClick={onNavigate} />
        ))}

        <div className="mt-auto">
          {user ? (
            <>
              {expanded && (
                <p className="px-4 pb-1 text-base wrap-anywhere text-ink-600">
                  Logged in as{' '}
                  <span className="block font-semibold text-brand-900">{user.name}</span>
                </p>
              )}
              <button
                type="button"
                onClick={onLogout}
                title={expanded ? undefined : `Logout (${user.name})`}
                className={`${ITEM} ${IDLE}`}
              >
                <LogOut className="size-6 shrink-0" aria-hidden="true" />
                <span className={expanded ? '' : 'sr-only'}>Logout</span>
              </button>
            </>
          ) : (
            <Tab to="/login" label="Login" Icon={LogIn} expanded={expanded} onClick={onNavigate} />
          )}
        </div>
      </nav>
    </div>
  );
}
