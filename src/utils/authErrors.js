const MESSAGES = {
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/wrong-password': 'Incorrect email or password.',
  'auth/user-not-found': 'Incorrect email or password.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/too-many-requests': 'Too many attempts. Please wait a bit and try again.',
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/weak-password': 'Password is too weak. Use at least 8 characters.',
  'auth/popup-closed-by-user': 'The GitHub sign-in window was closed before finishing.',
  'auth/cancelled-popup-request': 'The GitHub sign-in window was closed before finishing.',
  'auth/popup-blocked': 'Your browser blocked the sign-in popup. Allow popups and try again.',
  'auth/account-exists-with-different-credential':
    'This email is already registered with another sign-in method. Sign in with that method first.',
  'auth/network-request-failed': 'Network error. Check your connection and try again.',
};

export function authErrorMessage(err, fallback = 'Something went wrong. Please try again.') {
  return MESSAGES[err?.code] || fallback;
}
