import { useState } from 'react';
import { deleteGuest } from '../services/api.js';
import Dialog from './Dialog.jsx';
import ErrorNotice from './ErrorNotice.jsx';
import LoadingButton from './LoadingButton.jsx';

export default function DeleteGuestDialog({ guest, onClose, onDeleted }) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  async function handleDelete() {
    setError('');
    setDeleting(true);
    try {
      await deleteGuest(guest.guestId);
      onDeleted(guest);
    } catch (err) {
      setError(err.message);
      setDeleting(false);
    }
  }

  return (
    <Dialog title="Delete this guest?" busy={deleting} onClose={onClose} className="max-w-md">
      <p className="mt-3 text-lg wrap-anywhere">
        <strong className="font-semibold">{guest.fullName}</strong> ({guest.guestId}) will be
        removed from the guest list and the totals. You cannot bring them back from this app.
      </p>
      <ErrorNotice title="Delete not confirmed." message={error} />
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        {/* First in the dialog, so a stray Enter cancels rather than deletes */}
        <button
          type="button"
          onClick={onClose}
          disabled={deleting}
          className="h-13 rounded-lg border border-line px-6 text-lg font-semibold text-brand-800 transition-colors duration-150 hover:bg-mist focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-wait disabled:opacity-60"
        >
          Cancel
        </button>
        <LoadingButton
          type="button"
          onClick={handleDelete}
          loading={deleting}
          loadingText="Deleting…"
          tone="danger"
        >
          Delete Guest
        </LoadingButton>
      </div>
    </Dialog>
  );
}
