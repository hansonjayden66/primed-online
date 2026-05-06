/**
 * PRIMED Online — Firebase configuration (placeholders)
 *
 * SETUP (after you create a Firebase project):
 * 1. Firebase Console → Project settings → Your apps → Web app
 * 2. Copy the `firebaseConfig` object values into the object below
 * 3. Enable Firestore + Authentication as needed for later stages
 *
 * Never commit real API keys to public repos. For production, consider
 * restricting your API key by HTTP referrer in Google Cloud Console.
 */

// eslint-disable-next-line no-unused-vars
const PRIMED_FIREBASE_CONFIG = {
  apiKey: 'YOUR_API_KEY_HERE',
  authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT_ID.appspot.com',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

/**
 * Initialize Firebase when keys are real. Safe no-op if still placeholder.
 * Called from app.js after DOM ready.
 */
function primedInitFirebase() {
  const placeholder =
    !PRIMED_FIREBASE_CONFIG.apiKey ||
    PRIMED_FIREBASE_CONFIG.apiKey === 'YOUR_API_KEY_HERE';

  if (typeof firebase === 'undefined') {
    console.info('[PRIMED] Firebase SDK not loaded — skipping init.');
    return null;
  }

  if (placeholder) {
    console.info('[PRIMED] Firebase config still has placeholders — skipping init.');
    return null;
  }

  try {
    if (firebase.apps && firebase.apps.length) {
      return firebase.app();
    }
    return firebase.initializeApp(PRIMED_FIREBASE_CONFIG);
  } catch (e) {
    console.warn('[PRIMED] Firebase init failed:', e);
    return null;
  }
}
