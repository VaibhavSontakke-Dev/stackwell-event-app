import { ClipboardList, UserPlus } from 'lucide-react';
import { NavLink } from 'react-router';

const TABS = [
  { to: '/register', label: 'Register', Icon: UserPlus },
  { to: '/list', label: 'List', Icon: ClipboardList },
];

// Phones and portrait tablets: a slim icon rail at the side, leaving the width to
// the form. Landscape tablets and laptops: a full column with the logo.
export default function SideTabs({ toggle }) {
  return (
    <nav
      aria-label="Main"
      className="sticky top-0 z-5 flex h-dvh w-17 shrink-0 flex-col gap-2 border-r border-slate-200 bg-white p-1.5 md:w-26 md:p-2 lg:w-52 lg:p-4"
    >
      {toggle}
      <img
        src="/stacwell-logo.webp"
        alt="Stacwell Rubber"
        width="384"
        height="131"
        className="mb-4 hidden h-auto w-full lg:block"
      />
      {TABS.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex h-16 flex-col items-center justify-center gap-1 rounded-lg text-xs font-semibold transition-colors duration-150 focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-accent md:h-18 md:text-base lg:h-13 lg:flex-row lg:justify-start lg:gap-3 lg:px-4 lg:text-lg ${
              isActive
                ? 'bg-brand-800 text-white'
                : 'text-ink-600 hover:bg-mist hover:text-brand-800'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Icon
                className={`size-6 shrink-0 lg:size-5 ${isActive ? 'text-accent' : ''}`}
                aria-hidden="true"
              />
              {label}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
