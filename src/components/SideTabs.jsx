import { ClipboardList, LogOut, UserPlus } from 'lucide-react';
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

// Laptops: a slim rail of icons that widens to show labels. Phones and tablets
// (compact): only shown expanded, over the page, so the form keeps the full width.
export default function SideTabs({
  compact,
  expanded,
  toggleRef,
  onToggle,
  onNavigate,
  user,
  onLogout,
}) {
  return (
    <>
      {compact && (
        <div
          className="fixed inset-0 z-6 animate-fade bg-brand-900/55"
          onClick={onToggle}
          aria-hidden="true"
        />
      )}
      <nav
        aria-label="Main"
        className={`top-0 left-0 z-6 flex h-dvh shrink-0 flex-col gap-2 overflow-x-hidden overflow-y-auto border-r border-slate-200 bg-white p-1.5 ${
          compact ? 'fixed' : 'sticky'
        } ${expanded ? 'w-56' : 'w-17'}`}
      >
        <SideBarToggle ref={toggleRef} expanded={expanded} onClick={onToggle} />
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
        </div>
      </nav>
    </>
  );
}
