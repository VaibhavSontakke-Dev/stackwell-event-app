import { LoaderCircle } from 'lucide-react';

const TONES = {
  primary: 'bg-brand-800 hover:bg-brand-700 disabled:bg-brand-700',
  danger: 'bg-red-700 hover:bg-red-800 disabled:bg-red-800',
};

export default function LoadingButton({
  loading,
  loadingText,
  tone = 'primary',
  children,
  className = '',
  ...props
}) {
  return (
    <button
      disabled={loading}
      className={`flex h-13 items-center justify-center gap-2.5 rounded-lg px-6 text-lg font-semibold text-white transition-colors duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-wait ${TONES[tone]} ${className}`}
      {...props}
    >
      {loading ? (
        <>
          <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
          {loadingText}
        </>
      ) : (
        children
      )}
    </button>
  );
}
