import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 20000,
});

/** Returns every registered guest, newest check-in first. */
export async function fetchGuests(signal) {
  const { data } = await api.get('/guests', { signal });
  return data.data;
}

/**
 * Turns a failed request into an Error with a staff-readable message and, for
 * rejected input, a `fieldErrors` object keyed by field name.
 */
function toReadableError(err) {
  const body = err.response?.data;
  const fallback =
    err.code === 'ECONNABORTED'
      ? 'The server took too long to respond, so this could not be confirmed. Check the list before trying again.'
      : 'Could not reach the server. Check the connection and try again.';

  const error = new Error(body?.message || fallback);
  error.fieldErrors = Object.fromEntries(
    (body?.errors ?? []).map(({ field, message }) => [field, message]),
  );
  return error;
}

/** Checks the credentials and returns the user ({ username, name }). */
export async function login(credentials) {
  try {
    const { data } = await api.post('/auth/login', credentials);
    return data.data;
  } catch (err) {
    throw new Error(
      err.response?.data?.message ||
        'Could not reach the server. Check the connection and try again.',
    );
  }
}

/** Saves a new guest and returns the stored record. */
export async function registerGuest(guest) {
  try {
    const { data } = await api.post('/guests', guest);
    return data.data;
  } catch (err) {
    throw toReadableError(err);
  }
}

/** Updates a guest's details and returns the stored record. */
export async function updateGuest(guestId, guest) {
  try {
    const { data } = await api.put(`/guests/${encodeURIComponent(guestId)}`, guest);
    return data.data;
  } catch (err) {
    throw toReadableError(err);
  }
}

export async function deleteGuest(guestId) {
  try {
    await api.delete(`/guests/${encodeURIComponent(guestId)}`);
  } catch (err) {
    // Already removed on another device: the outcome staff asked for.
    if (err.response?.status === 404 && err.response.data?.message) return;
    throw toReadableError(err);
  }
}
