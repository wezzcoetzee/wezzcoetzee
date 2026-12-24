'use client';

import { useEffect, useRef } from 'react';
import { repository } from '@/data/journal';
import { followJournal } from './followJournal';

function positionBubble(pet: HTMLButtonElement, dialog: HTMLDialogElement) {
  const rect = pet.getBoundingClientRect();
  const center = rect.left + rect.width / 2;
  const left = Math.max(
    12,
    Math.min(
      center - dialog.offsetWidth / 2,
      document.documentElement.clientWidth - dialog.offsetWidth - 12
    )
  );
  const below = rect.top < dialog.offsetHeight + 24;
  const top = below ? rect.bottom + 15 : rect.top - dialog.offsetHeight - 15;
  dialog.classList.toggle('below', below);
  dialog.style.left = left + 'px';
  dialog.style.top = Math.max(8, Math.min(top, innerHeight - dialog.offsetHeight - 8)) + 'px';
  dialog.style.setProperty(
    '--tail',
    Math.max(16, Math.min(center - left, dialog.offsetWidth - 16)) + 'px'
  );
}

export function Tokengochi() {
  const button = useRef<HTMLButtonElement>(null);
  const bubble = useRef<HTMLDialogElement>(null);
  const taps = useRef(0);

  useEffect(() => {
    const pet = button.current!;
    const dialog = bubble.current!;
    const stop = followJournal(pet, dialog);
    const reposition = () => {
      if (dialog.open) positionBubble(pet, dialog);
    };
    window.addEventListener('resize', reposition);
    return () => {
      stop();
      window.removeEventListener('resize', reposition);
    };
  }, []);

  function play() {
    const pet = button.current!;
    const dialog = bubble.current!;
    const sprite = pet.querySelector('svg')!;
    sprite.getAnimations().forEach((animation) => animation.cancel());
    taps.current++;
    if (taps.current === 3) {
      taps.current = 0;
      pet.getAnimations().forEach((animation) => animation.finish());
      dialog.showModal();
      positionBubble(pet, dialog);
    } else if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const big = taps.current === 2;
      sprite.animate(
        {
          transform: [
            'none',
            'scale(1.12,.83)',
            big ? 'translateY(-148%) rotate(-19deg)' : 'translateY(-62%) rotate(9deg)',
            'scale(1.1,.88)',
            'none',
          ],
        },
        { duration: big ? 510 : 370, easing: 'ease-in-out' }
      );
    }
  }

  return (
    <>
      <button
        ref={button}
        type="button"
        className="pet"
        aria-label="Play with Tokengochi. Activate three times to see the project."
        aria-haspopup="dialog"
        onClick={play}
      >
        <svg viewBox="0 0 16 14" aria-hidden="true">
          <defs>
            <mask id="pet-body">
              <rect width="16" height="14" fill="white" />
              <path fill="black" d="M4 5H6V7H10V5H12V7H10V9H6V7H4Z" />
            </mask>
          </defs>
          <path
            mask="url(#pet-body)"
            d="M4 0H12V1H14V2H15V3H16V9H15V11H14V12H2V11H1V9H0V3H1V2H2V1H4Z"
          />
          <path d="M3 12H6V14H2V13H3ZM10 12H13V13H14V14H10Z" />
        </svg>
      </button>
      <dialog
        ref={bubble}
        className="pet-bubble"
        aria-labelledby="pet-title"
        aria-describedby="pet-bio"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <form method="dialog">
          <h2 id="pet-title">Hey, you found me!</h2>
          <p id="pet-bio">I’m Tokengochi, a little pet that lives on Claude usage.</p>
          <div>
            <a href={repository('tokengochi')} target="_blank" rel="noopener noreferrer">
              View on GitHub ↗
            </a>
            <button>Maybe later</button>
          </div>
        </form>
      </dialog>
    </>
  );
}
