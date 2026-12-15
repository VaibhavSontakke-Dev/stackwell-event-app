import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 20000,
});

/** Sends the login token with every request from now on; null stops sending it. */
export function setAuthToken(token) {
  if (token) api.defaults.headers.common.Authorization = `Bearer ${token}`;
  else delete api.defaults.headers.common.Authorization;
}

/** Calls back when the server no longer accepts the login. Returns a function that stops it. */
export function onLoginExpired(callback) {
  const id = api.interceptors.response.use(undefined, (err) => {
    if (err.response?.status === 401 && !err.config.url.startsWith('/auth/')) callback();
    return Promise.reject(err);
  });
  return () => api.interceptors.response.eject(id);
}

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

/** Checks the credentials and returns the user ({ username, name, token }). */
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

/** Ends the login on the server. This device forgets it either way. */
export async function logout() {
  try {
    await api.post('/auth/logout');
  } catch {
    // Out of reach: the login expires on its own.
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
