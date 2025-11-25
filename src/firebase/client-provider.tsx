
'use client';

import { FirebaseProvider } from './provider';
import { initializeFirebase } from '.';

export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <FirebaseProvider value={initializeFirebase()}>{children}</FirebaseProvider>;
}
