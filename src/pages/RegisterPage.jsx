import GuestForm from '../components/GuestForm.jsx';

// Kept compact and at the top, so a tablet shows the whole form without scrolling.
export default function RegisterPage({ form, setForm, sideBarHidden }) {
  return (
    // With the side bar hidden, the header sits level with the button that shows it.
    <div className={`mx-auto w-full max-w-4xl ${sideBarHidden ? '-mt-11' : ''}`}>
      <header className="mb-4 text-center">
        <img
          src="/stacwell-logo.webp"
          alt="Stacwell Rubber"
          width="384"
          height="131"
          className={`mx-auto mb-2 h-auto w-36 short:hidden ${sideBarHidden ? '' : 'lg:hidden'}`}
        />
        <h1 className="font-display text-brand-800">
          <span className="block text-lg leading-6 sm:text-xl">
            Welcome to the Grand Inauguration of
          </span>
          <span className="block text-2xl leading-tight text-balance sm:text-3xl">
            Stacwell Rubber Pvt. Ltd.
          </span>
        </h1>
        <p className="text-base font-semibold text-brand-700">Pune, India</p>
        <p className="mt-1 text-base text-pretty text-ink-600">
          We are delighted to have you with us. Please enter your details to register your
          attendance.
        </p>
      </header>
      <GuestForm form={form} setForm={setForm} />
    </div>
  );
}
