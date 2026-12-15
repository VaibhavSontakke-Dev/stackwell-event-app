import { useState } from 'react';

const USER_KEY = 'user';

// Storage can be blocked by browser settings; login should still work then, but
// is forgotten when the page is refreshed.
function readUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}

/** The logged-in user ({ username, name }) or null. Identification only: nothing requires it. */
export function useUser() {
  const [user, setUser] = useState(readUser);

  function changeUser(next) {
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
