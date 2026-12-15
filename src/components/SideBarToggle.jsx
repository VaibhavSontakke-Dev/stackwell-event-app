import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';

export default function SideBarToggle({ ref, hidden, onClick }) {
  const label = hidden ? 'Show side bar' : 'Hide side bar';
  const Icon = hidden ? PanelLeftOpen : PanelLeftClose;

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      aria-expanded={!hidden}
      className={`flex h-11 items-center justify-center rounded-lg text-brand-800 transition-colors duration-150 hover:bg-mist focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-accent ${
        hidden ? 'w-11 border border-slate-200 bg-white shadow-sm' : 'w-full shrink-0 lg:w-11'
      }`}
    >
      <Icon className="size-6" aria-hidden="true" />
    </button>
  );
}
