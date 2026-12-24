type Stop = { x: number; y: number; at: number };

// On tall screens the photo can leave the viewport before the first half-screen.
export function jumpThresholds(end: number, step: number, photoTop: number) {
  const first = Math.min(step, photoTop - 32);
  if (end <= first + 32) return [];
  const count = Math.max(1, Math.ceil((end - first) / (step * 1.08)));
  return Array.from({ length: count }, (_, i) => first + ((end - first) * i) / count);
}

// Positions are relative to the sheet. Only measure on layout changes.
function route(sheet: HTMLElement, pet: HTMLButtonElement) {
  const box = sheet.getBoundingClientRect();
  const cover = sheet.querySelector('.cover')!.getBoundingClientRect();
  const footer = sheet.querySelector('footer')!.getBoundingClientRect();
  const width = pet.offsetWidth;
  const height = pet.offsetHeight;
  const step = innerHeight / 2;
  const end = Math.max(0, document.documentElement.scrollHeight - innerHeight);
  const stops: Stop[] = [
    { x: cover.right - box.left - width * 1.6, y: cover.top - box.top - height, at: 0 },
  ];
  if (!end) return stops;

  // The middle of a year rule is clear between the year and the Notes label.
  const rules = Array.from(sheet.querySelectorAll('.archive section h2'))
    .filter((el) => el.getClientRects().length)
    .map((el) => el.getBoundingClientRect().bottom - box.top - height - 2);
  const gutter = cover.left - box.left;
  const thresholds = jumpThresholds(end, step, stops[0].y);
  for (const [i, at] of thresholds.entries()) {
    const y = at + step * 1.23;
    const right = Math.floor((i + 2) / 3) % 2 === 0;
    const rule = rules.find((pos) => Math.abs(pos - y) < step * 0.14);
    const inset = (gutter - width) / 2;
    const margin = right ? box.width - inset - width : inset;
    stops.push({
      x: rule === undefined ? margin : box.width * (right ? 0.62 : 0.38) - width / 2,
      y: rule ?? y,
      at,
    });
  }
  const last = stops[stops.length - 1];
  const x = last.x > box.width / 2 ? gutter + width : box.width - gutter - width * 2;
  stops.push({ x, y: footer.top - box.top - height, at: end });
  return stops;
}

function hop(pet: HTMLButtonElement, dx: number, dy: number, inward: number) {
  const wide = Math.abs(dx) > innerWidth * 0.42;
  const duration = wide ? 650 : 520;
  const side = Math.abs(dx) < 22 ? inward : -Math.sign(dx);
  const turn = 'translateX(' + side * 1.65 + 'px)';
  pet
    .querySelector('mask path')!
    .animate(
      [
        { transform: 'none' },
        { transform: turn, offset: 0.1 },
        { transform: turn, offset: 0.79 },
        { transform: 'none' },
      ],
      { duration }
    );
  const frame = (x: number, y: number, angle: number, scale: number, offset: number) => ({
    transform: `translate(${x}px,${y}px) rotate(${angle}deg) scaleY(${scale})`,
    offset,
  });
  const frames = [frame(dx, dy, 0, 1, 0), frame(dx, dy, side * 5, 0.78, 0.13)];
  // A parabola with its peak 23px above the higher endpoint, in either direction.
  const arc = (Math.sqrt(23) + Math.sqrt(Math.abs(dy) + 23)) ** 2;
  for (let k = 1; k < 32; k++) {
    const t = k / 32,
      bend = Math.sin(Math.PI * t);
    frames.push(
      frame(
        dx * (1 - t) + (wide ? 0 : inward * 32 * bend),
        dy * (1 - t) - arc * t * (1 - t),
        side * 13 * bend,
        1 + 0.05 * bend,
        0.13 + 0.74 * t
      )
    );
  }
  frames.push(frame(0, 0, 0, 0.8, 0.87), frame(0, 0, 0, 1, 1));
  pet.animate(frames, { duration });
}

export function followJournal(pet: HTMLButtonElement, dialog: HTMLDialogElement) {
  const sheet = pet.closest<HTMLElement>('.sheet')!;
  const sprite = pet.querySelector('svg')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let stops: Stop[] = [];
  let index = 0;
  let timer: number;
  function rest(delay = 1400) {
    clearTimeout(timer);
    if (reduced.matches || document.hidden || dialog.open) return;
    timer = window.setTimeout(() => {
      if (dialog.open || document.hidden || reduced.matches) return;
      if (!pet.getAnimations({ subtree: true }).some((a) => a.playState === 'running')) {
        sprite.animate(
          { transform: ['none', 'rotate(-9deg)', 'rotate(8deg)', 'rotate(-5deg)', 'none'] },
          { duration: 1720, easing: 'ease-in-out' }
        );
      }
      rest(6300);
    }, delay);
  }
  function land(next: number, animate: boolean) {
    const start = pet.getBoundingClientRect();
    const { x, y } = stops[next];
    pet.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    // Keep the landing position separate from the relative transform during flight.
    pet.style.translate = `${x}px ${y}px`;
    if (animate) {
      const target = pet.getBoundingClientRect();
      const top = Math.max(-start.height, Math.min(innerHeight, start.top));
      hop(pet, start.left - target.left, top - target.top, target.left > innerWidth / 2 ? -1 : 1);
    }
    index = next;
    rest();
  }
  function track() {
    if (reduced.matches || dialog.open) return;
    let next = index;
    while (next + 1 < stops.length && scrollY >= stops[next + 1].at - 1) next++;
    // Leave room to reverse a scroll without bouncing back across the same threshold.
    while (
      next > 0 &&
      scrollY <=
        Math.max(0, stops[next].at - innerHeight * (next === stops.length - 1 ? 0.08 : 0.19))
    )
      next--;
    if (next !== index) land(next, true);
    else rest();
  }
  function measure() {
    stops = route(sheet, pet);
    land(
      reduced.matches
        ? 0
        : Math.max(
            0,
            stops.findLastIndex((s) => s.at <= scrollY + 1)
          ),
      false
    );
  }
  measure();
  pet.style.visibility = 'visible';
  if (!reduced.matches && scrollY === 0) {
    sprite.animate(
      {
        transform: [
          'translateX(420%)',
          'translate(135%,-95%) rotate(-10deg)',
          'scale(1.12,.84)',
          'none',
        ],
      },
      { duration: 620, delay: 630, fill: 'backwards', easing: 'ease-out' }
    );
  }
  let height = sheet.offsetHeight;
  const observer = new ResizeObserver(() => {
    if (height !== sheet.offsetHeight) {
      height = sheet.offsetHeight;
      measure();
    }
  });
  observer.observe(sheet);
  window.addEventListener('scroll', track, { passive: true });
  window.addEventListener('resize', measure);
  reduced.addEventListener('change', measure);
  const visibilityChanged = () => rest();
  document.addEventListener('visibilitychange', visibilityChanged);
  dialog.addEventListener('close', track);
  return () => {
    observer.disconnect();
    clearTimeout(timer);
    pet.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    window.removeEventListener('scroll', track);
    window.removeEventListener('resize', measure);
    reduced.removeEventListener('change', measure);
    document.removeEventListener('visibilitychange', visibilityChanged);
    dialog.removeEventListener('close', track);
  };
}
