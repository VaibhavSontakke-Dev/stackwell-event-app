import { useEffect, useState } from 'react';
import { EMPTY_FORM, useGuestForm } from '../hooks/useGuestForm.js';
import { registerGuest } from '../services/api.js';
import ErrorNotice from './ErrorNotice.jsx';
import GuestFields from './GuestFields.jsx';
import LoadingButton from './LoadingButton.jsx';
import SuccessModal from './SuccessModal.jsx';

// The entered details live in App, so opening the list mid-entry does not lose them.
export default function GuestForm({ form, setForm }) {
  const [registeredGuest, setRegisteredGuest] = useState(null);
  const { formRef, errors, submitError, submitting, focusField, setValue, handleSubmit } =
    useGuestForm({
      form,
      setForm,
      save: registerGuest,
      onSaved: (guest) => {
        setForm(EMPTY_FORM);
        setRegisteredGuest(guest);
      },
    });

  useEffect(() => {
    focusField('fullName');
  }, []);

  function handleNextGuest() {
    setRegisteredGuest(null);
    focusField('fullName');
  }

  return (
    <>
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        aria-label="Guest registration"
        className="rounded-2xl border-t-4 border-accent bg-white p-4 shadow-xl shadow-brand-900/8 sm:px-8 sm:py-5"
      >
        <fieldset disabled={submitting} className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
          <GuestFields form={form} errors={errors} onChange={setValue} />
          {/* The top margin lines the button up with the field beside it */}
          <LoadingButton
            type="submit"
            loading={submitting}
            loadingText="Registering…"
            className="w-full sm:mt-7.5"
          >
            Submit
          </LoadingButton>
        </fieldset>
        <ErrorNotice
          title="Registration not confirmed."
          message={submitError && `${submitError} The details entered are still here.`}
        />
      </form>

      {registeredGuest && <SuccessModal guest={registeredGuest} onClose={handleNextGuest} />}
    </>
  );
}
