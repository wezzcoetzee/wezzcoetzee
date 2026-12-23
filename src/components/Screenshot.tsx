'use client';

import Image from 'next/image';
import { useRef } from 'react';
import type { Entry } from '@/data/journal';

export function Screenshot({ image }: { image: NonNullable<Entry['image']> }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="screenshot"
        aria-label={`Enlarge: ${image.alt}`}
        onClick={() => dialog.current?.showModal()}
      >
        <Image {...image} alt={image.alt} />
      </button>
      <dialog
        ref={dialog}
        aria-label={image.alt}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <form method="dialog">
          <button>Close ×</button>
        </form>
        <Image {...image} alt={image.alt} />
      </dialog>
    </>
  );
}
