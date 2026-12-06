import { useEffect } from 'react';

/** One JSON-LD script tag. Replaces any earlier script with the same id. */
export function JsonLd({ id, data }: { id: string; data: unknown }) {
  const json = JSON.stringify(data);
  useEffect(() => {
    document.getElementById(id)?.remove();
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.text = json;
    document.head.appendChild(script);
    return () => {
      document.getElementById(id)?.remove();
    };
  }, [id, json]);
  return null;
}
