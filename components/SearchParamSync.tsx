'use client';
import { Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

// Reads the query string without forcing the whole page to wait for it, so the page
// itself is prerendered with its full content and metadata in the first HTML response.
function Sync({ onChange }: { onChange: (query: string) => void }) {
  const query = useSearchParams().toString();
  useEffect(() => { onChange(query); }, [query, onChange]);
  return null;
}

export function SearchParamSync({ onChange }: { onChange: (query: string) => void }) {
  return <Suspense fallback={null}><Sync onChange={onChange} /></Suspense>;
}
