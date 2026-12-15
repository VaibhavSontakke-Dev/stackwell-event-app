import { useEffect, useRef, useState } from 'react';

export const CATEGORIES = [
  'Chief Guest',
  'VIP / Special Guest',
  'Business Associate',
  'Client / Customer',
  'Government Official',
  'Friend / Family',
  'Other',
];

export const MAX_PERSONS = 100;

export const EMPTY_FORM = {
  fullName: '',
  mobileNumber: '',
  city: '',
  organization: '',
  designation: '',
  guestCategory: '',
  numberOfPersons: '1',
};

function validate(form) {
  const errors = {};
  const mobile = form.mobileNumber.replace(/[\s()-]/g, '');
  const persons = Number(form.numberOfPersons);

  if (!form.fullName.trim()) errors.fullName = 'Enter the guest’s full name';
  if (!mobile) errors.mobileNumber = 'Enter a mobile number';
  else if (!/^\+?\d{10,15}$/.test(mobile))
    errors.mobileNumber = 'Enter a valid mobile number (10 to 15 digits)';
  if (!form.city.trim()) errors.city = 'Enter a city or village';
  if (!form.guestCategory) errors.guestCategory = 'Select a guest category';
  if (!Number.isInteger(persons) || persons < 1 || persons > MAX_PERSONS)
    errors.numberOfPersons = `Enter a number from 1 to ${MAX_PERSONS}`;

  return errors;
}

/**
 * Validation, error display and one-at-a-time saving, shared by registration and
 * editing. Entered details are never cleared here, so a failed save loses nothing.
 */
export function useGuestForm({ form, setForm, save, onSaved }) {
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef(null);
  // State updates are asynchronous; the ref blocks a second click immediately.
  const inFlight = useRef(false);

  const focusField = (name) => formRef.current?.elements[name]?.focus();

  // When the server rejects a field, take staff to it. Waits for `submitting` to
  // clear because disabled fields cannot take focus.
  useEffect(() => {
    if (submitting || document.activeElement !== document.body) return;
    const firstInvalid = Object.keys(EMPTY_FORM).find((name) => errors[name]);
    if (firstInvalid) focusField(firstInvalid);
  }, [errors, submitting]);

  function setValue(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors(({ [name]: _cleared, ...rest }) => rest);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (inFlight.current) return;

    setSubmitError('');
    const found = validate(form);
    setErrors(found);
    const firstInvalid = Object.keys(EMPTY_FORM).find((name) => found[name]);
    if (firstInvalid) {
      focusField(firstInvalid);
      return;
    }

    inFlight.current = true;
    setSubmitting(true);
    try {
      onSaved(await save({ ...form, numberOfPersons: Number(form.numberOfPersons) }));
    } catch (err) {
      setSubmitError(err.message);
      setErrors(err.fieldErrors ?? {});
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  return { formRef, errors, submitError, submitting, focusField, setValue, handleSubmit };
}
