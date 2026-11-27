const base = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const IconCamera = (p) => (<svg {...base} {...p}><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg>)
export const IconPlus = (p) => (<svg {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>)
export const IconCheck = (p) => (<svg {...base} {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>)
export const IconTrash = (p) => (<svg {...base} {...p}><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12h10l1-12M9 7V4h6v3" /></svg>)
export const IconPin = (p) => (<svg {...base} {...p}><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>)
export const IconOut = (p) => (<svg {...base} {...p}><path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9" /></svg>)
export const IconBack = (p) => (<svg {...base} {...p}><path d="M15 5l-7 7 7 7" /></svg>)
export const IconBox = (p) => (<svg {...base} {...p}><path d="M3 8l9-4 9 4-9 4-9-4zM3 8v8l9 4 9-4V8M12 12v8" /></svg>)

// Etiqueta de bagagem usada no login
export const EtiquetaLogo = () => (
  <svg width="84" height="104" viewBox="0 0 84 104" fill="none">
    <path d="M42 0v14" stroke="#ffb703" strokeWidth="4" strokeLinecap="round" />
    <path d="M14 30a10 10 0 0 1 10-10h36a10 10 0 0 1 10 10v58a10 10 0 0 1-10 10H24a10 10 0 0 1-10-10z" fill="#ffb703" />
    <circle cx="42" cy="34" r="6" fill="#0d3b3d" />
    <rect x="26" y="52" width="32" height="5" rx="2.5" fill="#0d3b3d" opacity=".85" />
    <rect x="26" y="64" width="24" height="5" rx="2.5" fill="#0d3b3d" opacity=".5" />
    <rect x="26" y="76" width="28" height="5" rx="2.5" fill="#0d3b3d" opacity=".3" />
  </svg>
)
