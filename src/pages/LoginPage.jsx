import { useRef, useState } from 'react';
import ErrorNotice from '../components/ErrorNotice.jsx';
import LoadingButton from '../components/LoadingButton.jsx';
import { login } from '../services/api.js';

const FIELDS = [
  {
    name: 'username',
    label: 'Username',
    type: 'text',
    inputMode: 'email', // puts @ on the tablet keyboard
    placeholder: 'name@gmail.com',
    autoComplete: 'username',
  },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password' },
];

export default function LoginPage({ expired, onLogin }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef(null);

  function handleChange({ target: { name, value } }) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors(({ [name]: _cleared, ...rest }) => rest);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError('');
    const found = {};
    if (!form.username.trim()) found.username = 'Enter your username';
    if (!form.password) found.password = 'Enter your password';
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current.elements[firstInvalid].focus();
      return;
    }

    setSubmitting(true);
    try {
      onLogin(await login(form));
    } catch (err) {
      setSubmitError(err.message);
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md sm:pt-10">
      <img
        src="/stacwell-logo.webp"
        alt="Stacwell Rubber"
        width="384"
        height="131"
        className="mx-auto mb-4 h-auto w-44"
      />
      <h1 className="mb-4 text-center font-display text-3xl leading-tight text-brand-800 sm:text-4xl">
        Login
      </h1>
      <section className="rounded-2xl border-t-4 border-accent bg-white p-4 shadow-xl shadow-brand-900/8 sm:p-8">
        {expired && (
          <p role="status" className="mb-5 text-lg">
            Your login has expired. Please log in again.
          </p>
        )}
        <form ref={formRef} onSubmit={handleSubmit} noValidate aria-label="Login">
          <fieldset disabled={submitting} className="grid gap-5">
            {FIELDS.map(({ name, label, ...input }) => (
              <div key={name}>
                <label htmlFor={name} className="mb-1.5 block text-base font-semibold text-brand-900">
                  {label}
                </label>
                <input
                  {...input}
                  id={name}
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  className="field"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  aria-invalid={errors[name] ? true : undefined}
                  aria-describedby={errors[name] ? `${name}-error` : undefined}
                />
                {errors[name] && (
                  <p id={`${name}-error`} className="mt-1.5 text-base text-red-700">
                    {errors[name]}
                  </p>
                )}
              </div>
            ))}
            <LoadingButton type="submit" loading={submitting} loadingText="Logging in…">
              Login
            </LoadingButton>
          </fieldset>
          <ErrorNotice title="Login failed." message={submitError} />
        </form>
      </section>
    </div>
  );
}
