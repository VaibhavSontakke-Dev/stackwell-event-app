import { CircleAlert, Pencil, Trash2, UserPlus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import DeleteGuestDialog from '../components/DeleteGuestDialog.jsx';
import EditGuestDialog from '../components/EditGuestDialog.jsx';
import { fetchGuests } from '../services/api.js';
import { formatDate, formatTime } from '../utils/format.js';

const workDetails = (guest) => [guest.designation, guest.organization].filter(Boolean).join(', ');

function GuestActions({ guest, onEdit, onDelete, className = '' }) {
  const button =
    'flex size-11 items-center justify-center rounded-lg transition-colors duration-150 focus-visible:outline-3 focus-visible:outline-accent';
  return (
    <div className={`flex shrink-0 gap-1 ${className}`}>
      <button
        type="button"
        title="Edit"
        aria-label={`Edit ${guest.fullName}`}
        onClick={() => onEdit(guest)}
        className={`${button} text-brand-800 hover:bg-brand-800/10`}
      >
        <Pencil className="size-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        title="Delete"
        aria-label={`Delete ${guest.fullName}`}
        onClick={() => onDelete(guest)}
        className={`${button} text-red-700 hover:bg-red-700/10`}
      >
        <Trash2 className="size-5" aria-hidden="true" />
      </button>
    </div>
  );
}

function GuestTable({ guests, onEdit, onDelete }) {
  const cell = 'px-3 py-3 align-top xl:px-4';
  return (
    <table className="hidden w-full text-left text-base xl:table">
      <thead className="border-b border-slate-200 text-ink-600">
        <tr>
          {['Guest ID', 'Name', 'Mobile'].map((heading) => (
            <th key={heading} scope="col" className={`${cell} font-semibold`}>
              {heading}
            </th>
          ))}
          <th scope="col" className={`${cell} text-right font-semibold`}>
            Persons
          </th>
          <th scope="col" className={`${cell} font-semibold`}>
            Check-in
          </th>
          <th scope="col" className={`${cell} font-semibold`}>
            Created by
          </th>
          <th scope="col" className={`${cell} font-semibold`}>
            Actions
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-200">
        {guests.map((guest) => (
          <tr key={guest.guestId}>
            <td className={`${cell} whitespace-nowrap tabular-nums`}>{guest.guestId}</td>
            <td className={`${cell} wrap-anywhere`}>
              <span className="font-semibold">{guest.fullName}</span>
              <span className="block text-ink-600">{workDetails(guest)}</span>
            </td>
            <td className={`${cell} whitespace-nowrap tabular-nums`}>{guest.mobileNumber}</td>
            <td className={`${cell} text-right tabular-nums`}>{guest.numberOfPersons}</td>
            <td className={`${cell} whitespace-nowrap tabular-nums`}>
              {formatTime(guest.checkInTime)}
              <span className="block text-ink-600">{formatDate(guest.checkInDate)}</span>
            </td>
            <td className={`${cell} wrap-anywhere`}>{guest.createdBy}</td>
            <td className={cell}>
              <GuestActions
                guest={guest}
                onEdit={onEdit}
                onDelete={onDelete}
                className="-my-1 -ml-3"
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// The table does not fit a phone or portrait tablet. Tablets get three grouped
// columns per guest; phones stack the same groups.
function GuestBlocks({ guests, onEdit, onDelete }) {
  return (
    <ul className="divide-y divide-slate-200 xl:hidden">
      {guests.map((guest) => (
        <li key={guest.guestId} className="flex items-start gap-2 p-4 text-base md:px-5">
          <div className="min-w-0 flex-1 md:grid md:grid-cols-[1.2fr_1fr_1.2fr] md:gap-4">
            <div className="min-w-0 wrap-anywhere">
              <p className="text-lg leading-6 font-semibold">{guest.fullName}</p>
              <p className="text-ink-600">{workDetails(guest)}</p>
              <p className="text-ink-600 tabular-nums">{guest.guestId}</p>
            </div>
            <div className="mt-1 min-w-0 wrap-anywhere md:mt-0">
              <p className="tabular-nums">{guest.mobileNumber}</p>
            </div>
            <div className="mt-1 min-w-0 md:mt-0">
              <p>
                {guest.numberOfPersons} {guest.numberOfPersons === 1 ? 'person' : 'persons'}
              </p>
              <p className="text-ink-600">
                {formatTime(guest.checkInTime)}, {formatDate(guest.checkInDate)}
              </p>
              {guest.createdBy && (
                <p className="wrap-anywhere text-ink-600">By {guest.createdBy}</p>
              )}
            </div>
          </div>
          <GuestActions guest={guest} onEdit={onEdit} onDelete={onDelete} className="-mt-2 -mr-2" />
        </li>
      ))}
    </ul>
  );
}

export default function ListPage() {
  const [guests, setGuests] = useState(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchGuests(controller.signal)
      .then(setGuests)
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [attempt]);

  function retry() {
    setFailed(false);
    setAttempt((n) => n + 1);
  }

  function handleSaved(saved) {
    setGuests((list) => list.map((guest) => (guest.guestId === saved.guestId ? saved : guest)));
    setEditing(null);
  }

  function handleDeleted({ guestId }) {
    setGuests((list) => list.filter((guest) => guest.guestId !== guestId));
    setDeleting(null);
  }

  const totalPersons = guests?.reduce((sum, guest) => sum + guest.numberOfPersons, 0);

  return (
    <div className="mx-auto w-full max-w-6xl">
      <header className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl leading-tight text-brand-800 sm:text-4xl">
            Guest List
          </h1>
          {guests && (
            <p className="mt-1 text-lg text-ink-600">
              {guests.length} registered, {totalPersons} {totalPersons === 1 ? 'person' : 'persons'}{' '}
              in total
            </p>
          )}
        </div>
        <Link
          to="/register"
          className="flex h-12 shrink-0 items-center gap-2.5 rounded-lg bg-brand-800 px-5 text-lg font-semibold text-white transition-colors duration-150 hover:bg-brand-700 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <UserPlus className="size-5" aria-hidden="true" />
          Register
        </Link>
      </header>

      <section
        aria-label="Registered guests"
        className="overflow-hidden rounded-2xl border-t-4 border-accent bg-white shadow-xl shadow-brand-900/8"
      >
        {failed ? (
          <div role="alert" className="flex flex-col items-center gap-3 p-10 text-center">
            <CircleAlert className="size-7 text-red-700" aria-hidden="true" />
            <p className="text-lg">The guest list could not be loaded. Check the connection.</p>
            <button
              type="button"
              onClick={retry}
              className="h-12 rounded-lg border border-line px-5 text-lg font-semibold text-brand-800 transition-colors duration-150 hover:bg-mist focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Try again
            </button>
          </div>
        ) : !guests ? (
          <p role="status" className="p-10 text-center text-lg text-ink-600">
            Loading guests…
          </p>
        ) : guests.length === 0 ? (
          <p className="p-10 text-center text-lg text-ink-600">
            No guests yet. Registered guests will appear here.
          </p>
        ) : (
          <>
            <GuestTable guests={guests} onEdit={setEditing} onDelete={setDeleting} />
            <GuestBlocks guests={guests} onEdit={setEditing} onDelete={setDeleting} />
          </>
        )}
      </section>

      {editing && (
        <EditGuestDialog guest={editing} onClose={() => setEditing(null)} onSaved={handleSaved} />
      )}
      {deleting && (
        <DeleteGuestDialog
          guest={deleting}
          onClose={() => setDeleting(null)}
          onDeleted={handleDeleted}
        />
      )}
    </div>
  );
}
