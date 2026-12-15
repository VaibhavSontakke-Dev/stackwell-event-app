import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';

export default function SideBarToggle({ ref, expanded, onClick }) {
  const label = expanded ? 'Collapse side bar' : 'Expand side bar';
  const Icon = expanded ? PanelLeftClose : PanelLeftOpen;

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      aria-expanded={expanded}
      className="flex h-11 w-13 shrink-0 items-center justify-center rounded-lg text-brand-800 transition-colors duration-150 hover:bg-mist focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-accent"
    >
      <Icon className="size-6" aria-hidden="true" />
    </button>
  );
}
