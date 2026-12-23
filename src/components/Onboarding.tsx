export function Onboarding() {
  return (
    <svg
      viewBox="0 0 460 108"
      role="img"
      aria-label="Battery onboarding fell from about 26 weeks to 2 weeks"
    >
      <defs>
        <pattern
          id="hatch"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(35)"
        >
          <path d="M0 0V6" stroke="currentColor" strokeWidth="2" />
        </pattern>
      </defs>
      <g fill="currentColor" fontSize="17" fontFamily="Georgia,serif" fontStyle="italic">
        <text x="2" y="21">
          Before
        </text>
        <text x="450" y="21" textAnchor="end">
          6 months
        </text>
        <text x="2" y="79">
          After
        </text>
        <text x="450" y="79" textAnchor="end">
          2 weeks
        </text>
      </g>
      <path d="M2 31H450V45H2Z" fill="url(#hatch)" stroke="currentColor" />
      <path d="M2 89H36.5V103H2Z" fill="currentColor" />
    </svg>
  );
}
