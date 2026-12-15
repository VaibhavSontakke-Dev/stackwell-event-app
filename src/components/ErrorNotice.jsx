import { CircleAlert } from 'lucide-react';

export default function ErrorNotice({ title, message }) {
  return (
    <div role="alert">
      {message && (
        <div className="mt-5 flex animate-fade gap-3 rounded-lg border border-red-700/30 bg-red-50 p-4 text-left text-red-900">
          <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <p>
            <strong className="font-semibold">{title}</strong> {message}
          </p>
        </div>
      )}
    </div>
  );
}
