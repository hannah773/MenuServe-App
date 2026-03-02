export default function Icon({ icon = 'Add', style = 'Outline', className = '', ...props }) {
  const svgProps = {
    viewBox: '0 0 24 24',
    width: '24',
    height: '24',
    ...props,
  };

  const icons = {
    Add: (
      <svg className={className} fill="none" xmlns="http://www.w3.org/2000/svg" {...svgProps}>
        <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    Edit: (
      <svg className={className} fill="none" xmlns="http://www.w3.org/2000/svg" {...svgProps}>
        <path d="M3 17.25V21h3.75L17.81 9.94m-4.75-4.75l3.54-3.54a1.5 1.5 0 012.12 0l3.54 3.54a1.5 1.5 0 010 2.12l-3.54 3.54m-4.75-4.75l4.75 4.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    Tag: (
      <svg className={className} fill="none" xmlns="http://www.w3.org/2000/svg" {...svgProps}>
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7 7h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    Fire: (
      <svg className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...svgProps}>
        <path d="M13.48 5.48c.5-1.5 1.52-2.83 2.8-3.74-1.35 2.15-2.01 4.68-1.89 7.2.07 1.41.38 2.79.89 4.09-1.28-.99-2.14-2.48-2.38-4.1-.2-1.41-.14-2.85.58-4.45z" />
        <path d="M7 13c0 3.31 2.69 6 6 6s6-2.69 6-6c0-2.87-2.03-5.27-4.75-5.85.72 1.35 1.14 2.86 1.14 4.46 0 5.25-4.25 9.5-9.5 9.5.64-1.35 1.01-2.84 1.01-4.41 0-1.96-.59-3.77-1.6-5.3A5.984 5.984 0 017 13z" />
      </svg>
    ),
  };

  return icons[icon] || icons.Add;
}
