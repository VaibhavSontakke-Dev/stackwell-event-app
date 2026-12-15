import { ChevronDown, Minus, Plus } from 'lucide-react';
import { CATEGORIES, MAX_PERSONS } from '../hooks/useGuestForm.js';

function Field({ id, label, optional, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-base font-semibold text-brand-900">
        {label}{' '}
        {optional ? (
          <span className="font-normal text-ink-600">(optional)</span>
        ) : (
          <span className="text-red-700" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-base text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export default function GuestFields({ form, errors, onChange }) {
  function stepPersons(change) {
    const current = Number.parseInt(form.numberOfPersons, 10) || 0;
    onChange('numberOfPersons', String(Math.min(MAX_PERSONS, Math.max(1, current + change))));
  }

  const controlProps = (name) => ({
    id: name,
    name,
    value: form[name],
    onChange: ({ target }) => onChange(target.name, target.value),
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    // Browser suggestions would expose earlier guests' details at the desk.
    autoComplete: 'off',
    // Tablet keyboards otherwise "correct" names and villages into other words.
    autoCorrect: 'off',
    spellCheck: false,
  });

  const stepperButton =
    'flex size-13 shrink-0 items-center justify-center rounded-lg border border-line bg-white text-brand-800 transition-colors duration-150 hover:bg-mist focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-brand-700/40 disabled:text-line disabled:hover:bg-white';

  return (
    <>
      <Field id="fullName" label="Full Name" error={errors.fullName}>
        <input
          {...controlProps('fullName')}
          className="field"
          type="text"
          maxLength={100}
          autoCapitalize="words"
          required
        />
      </Field>

      <Field id="mobileNumber" label="Mobile Number" error={errors.mobileNumber}>
        <input
          {...controlProps('mobileNumber')}
          className="field"
          type="tel"
          inputMode="tel"
          maxLength={20}
          required
        />
      </Field>

      <Field id="city" label="City / Village" error={errors.city}>
        <input
          {...controlProps('city')}
          className="field"
          type="text"
          maxLength={100}
          autoCapitalize="words"
          required
        />
      </Field>

      <Field id="organization" label="Organization / Company" optional error={errors.organization}>
        <input
          {...controlProps('organization')}
          className="field"
          type="text"
          maxLength={150}
          autoCapitalize="words"
        />
      </Field>

      <Field id="designation" label="Designation" optional error={errors.designation}>
        <input
          {...controlProps('designation')}
          className="field"
          type="text"
          maxLength={150}
          autoCapitalize="words"
        />
      </Field>

      <Field id="guestCategory" label="Guest Category" error={errors.guestCategory}>
        <div className="relative">
          <select
            {...controlProps('guestCategory')}
            className="field appearance-none pr-11"
            required
          >
            <option value="" disabled>
              Select a category
            </option>
            {CATEGORIES.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-ink-600"
            aria-hidden="true"
          />
        </div>
      </Field>

      <Field id="numberOfPersons" label="Number of Persons" error={errors.numberOfPersons}>
        <div className="flex gap-2">
          <button
            type="button"
            className={stepperButton}
            onClick={() => stepPersons(-1)}
            disabled={Number(form.numberOfPersons) <= 1}
            aria-label="One person fewer"
          >
            <Minus className="size-5" aria-hidden="true" />
          </button>
          <input
            {...controlProps('numberOfPersons')}
            className="field text-center tabular-nums"
            type="text"
            inputMode="numeric"
            maxLength={3}
            onFocus={(event) => event.target.select()}
            required
          />
          <button
            type="button"
            className={stepperButton}
            onClick={() => stepPersons(1)}
            disabled={Number(form.numberOfPersons) >= MAX_PERSONS}
            aria-label="One person more"
          >
            <Plus className="size-5" aria-hidden="true" />
          </button>
        </div>
      </Field>
    </>
  );
}
