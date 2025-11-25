
'use client';

import { getAnalytics } from 'firebase/analytics';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { firebaseConfig } from './config';

function initializeFirebase() {
  const isConfigured = getApps().length > 0;
  const app = !isConfigured ? initializeApp(firebaseConfig) : getApp();
  const auth = getAuth(app);
  const firestore = getFirestore(app);

  if (typeof window !== 'undefined') {
    if ('analytics' in firebaseConfig) {
      getAnalytics(app);
    }
  }

  // NOTE: This is for local development only and should be removed
  // when the app is deployed.
  if (process.env.NODE_ENV === 'development') {
    // Make sure emulators are running locally
    // To start emulators, run `firebase emulators:start`
    try {
      connectAuthEmulator(auth, 'http://127.0.0.1:9099', {
        disableWarnings: true,
      });
      connectFirestoreEmulator(firestore, '127.0.0.1', 8080);
    } catch (e) {
      console.error(e);
    }
  }

  return { app, auth, firestore };
}

export { initializeFirebase };
export * from './provider';
export * from './auth/use-user';
export * from './firestore/use-doc';
export * from './firestore/use-collection';
