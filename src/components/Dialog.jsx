import { useEffect, useRef } from 'react';

/** Native modal dialog: the browser keeps focus inside it and restores it on close. */
export default function Dialog({ title, busy, onClose, className = '', children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
      className={`m-auto w-[calc(100%-2rem)] animate-rise rounded-2xl border-t-4 border-accent bg-white p-5 text-brand-900 shadow-2xl backdrop:bg-brand-900/55 sm:p-8 ${className}`}
    >
      <h2 id="dialog-title" className="font-display text-2xl text-brand-800 sm:text-3xl">
        {title}
      </h2>
      {children}
    </dialog>
  );
}
