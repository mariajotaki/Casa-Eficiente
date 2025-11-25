
'use client';

import {
  onSnapshot,
  collection,
  query,
  Query,
  DocumentData,
  FirestoreError,
  CollectionReference,
} from 'firebase/firestore';
import { useEffect, useState, useMemo } from 'react';

export function useCollection<T>(
  ref: Query<DocumentData> | CollectionReference<DocumentData> | null
) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<FirestoreError | null>(null);

  const memoizedRef = useMemo(() => ref, [ref ? ('path' in ref ? ref.path : ref) : null]);

  useEffect(() => {
    if (!memoizedRef) {
      setData([]);
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(
      memoizedRef,
      (snapshot) => {
        const result: T[] = [];
        snapshot.forEach((doc) => {
          result.push({ id: doc.id, ...doc.data() } as T);
        });
        setData(result);
        setLoading(false);
        setError(null);
      },
      (err) => {
        console.error(err);
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [memoizedRef]);

  return { data, loading, error };
}
