import { useState } from 'react';
import { setAuthToken } from '../services/api.js';

const USER_KEY = 'user';

// Storage can be blocked by browser settings; login should still work then, but
// is forgotten when the page is refreshed.
function readUser() {
  try {
    const user = JSON.parse(localStorage.getItem(USER_KEY));
    setAuthToken(user?.token);
    return user;
  } catch {
    return null;
  }
}

/** The logged-in user ({ username, name, token }) or null. */
export function useUser() {
  const [user, setUser] = useState(readUser);

  function changeUser(next) {
    setAuthToken(next?.token);
    setUser(next);
    try {
      if (next) localStorage.setItem(USER_KEY, JSON.stringify(next));
      else localStorage.removeItem(USER_KEY);
    } catch {
      // Not remembered on this device.
    }
  }

  return [user, changeUser];
}
