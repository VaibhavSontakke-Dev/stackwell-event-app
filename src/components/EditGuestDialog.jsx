import { useState } from 'react';
import { EMPTY_FORM, useGuestForm } from '../hooks/useGuestForm.js';
import { updateGuest } from '../services/api.js';
import Dialog from './Dialog.jsx';
import ErrorNotice from './ErrorNotice.jsx';
import GuestFields from './GuestFields.jsx';
import LoadingButton from './LoadingButton.jsx';

const toForm = (guest) =>
  Object.fromEntries(Object.keys(EMPTY_FORM).map((name) => [name, String(guest[name] ?? '')]));

export default function EditGuestDialog({ guest, onClose, onSaved }) {
  const [form, setForm] = useState(() => toForm(guest));
  const { formRef, errors, submitError, submitting, setValue, handleSubmit } = useGuestForm({
    form,
    setForm,
    save: (details) => updateGuest(guest.guestId, details),
    onSaved,
  });

  return (
    <Dialog title="Edit Guest" busy={submitting} onClose={onClose} className="max-w-3xl">
      <p className="mt-1 mb-5 text-lg text-ink-600">{guest.guestId}</p>
      <form ref={formRef} onSubmit={handleSubmit} noValidate>
        <fieldset disabled={submitting} className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
          <GuestFields form={form} errors={errors} onChange={setValue} />
        </fieldset>
        <ErrorNotice title="Changes not confirmed." message={submitError} />
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="h-13 rounded-lg border border-line px-6 text-lg font-semibold text-brand-800 transition-colors duration-150 hover:bg-mist focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-wait disabled:opacity-60"
          >
            Cancel
          </button>
          <LoadingButton type="submit" loading={submitting} loadingText="Saving…">
            Save Changes
          </LoadingButton>
        </div>
      </form>
    </Dialog>
  );
}
