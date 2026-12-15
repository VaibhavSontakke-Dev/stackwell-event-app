import { Check } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { formatTime } from '../utils/format.js';

export default function SuccessModal({ guest, onClose }) {
  const buttonRef = useRef(null);

  useEffect(() => {
    buttonRef.current.focus();
  }, []);

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    } else if (event.key === 'Tab') {
      // The button is the only control, so keep focus on it.
      event.preventDefault();
    } else if (
      event.key.length === 1 &&
      event.key !== ' ' &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey
    ) {
      // Staff can simply start typing the next name: onClose moves focus to
      // Full Name before the browser inserts this character.
      onClose();
    }
  }

  const details = [
    ['Guest Name', guest.fullName],
    ['Guest ID', guest.guestId],
    ['Number of Persons', guest.numberOfPersons],
    ['Check-in Time', formatTime(guest.checkInTime)],
  ];

  return (
    <div
      className="fixed inset-0 z-10 flex animate-fade overflow-y-auto bg-brand-900/55 p-4"
      onKeyDown={handleKeyDown}
      // Keep focus inside the dialog when the backdrop or text is pressed.
      onMouseDown={(event) => event.preventDefault()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="success-title"
        aria-describedby="success-text"
        className="m-auto w-full max-w-md animate-rise rounded-2xl bg-white p-6 text-center shadow-2xl sm:p-8"
      >
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-brand-800 ring-2 ring-accent ring-offset-4">
          <Check className="size-8 text-white" strokeWidth={2.5} aria-hidden="true" />
        </div>
        <h2 id="success-title" className="mt-6 font-display text-2xl text-brand-800 sm:text-3xl">
          Registration Successful!
        </h2>
        <p id="success-text" className="mt-2 text-lg text-ink-600">
          Guest attendance has been recorded successfully.
        </p>

        <dl className="my-6 divide-y divide-slate-200 border-y border-slate-200 text-left text-lg">
          {details.map(([label, value]) => (
            <div key={label} className="flex items-baseline justify-between gap-6 py-2.5">
              <dt className="shrink-0 text-ink-600">{label}</dt>
              <dd className="min-w-0 text-right font-semibold wrap-anywhere tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>

        <button
          ref={buttonRef}
          type="button"
          onClick={onClose}
          className="h-13 w-full rounded-lg bg-brand-800 px-6 text-lg font-semibold text-white transition-colors duration-150 hover:bg-brand-700 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Register Next Guest
        </button>
        <p className="mt-3 text-ink-600">Next guest can register now.</p>
      </div>
    </div>
  );
}
