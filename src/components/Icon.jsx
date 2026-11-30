// Small inline stroke-icon set so the site needs no icon library.
const PATHS = {
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowLeft: <path d="M19 12H5M11 6l-6 6 6 6" />,
  chevronLeft: <path d="M15 6l-6 6 6 6" />,
  chevronRight: <path d="M9 6l6 6-6 6" />,
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  star: <path d="M12 2l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 15.6 6.6 18.5l1.2-6L3.3 8.3l6.1-.7z" />,
  truck: (
    <>
      <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
  check: <path d="M5 12l5 5 9-10" />,
  download: <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  chat: (
    <>
      <path d="M4 5h16v11H9l-5 4z" />
      <path d="M8 10h8M8 13h5" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z" />
      <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
    </>
  ),
  send: <path d="M4 12l16-8-6 16-2.5-6.5z" />,
  list: <path d="M4 7h16M4 12h16M4 17h10" />,
  dollar: <path d="M12 3v18M5 8h9.5a3.5 3.5 0 0 1 0 7H5" />,
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="1" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  flame: (
    <>
      <path d="M12 3c3 3 5 6 5 9a5 5 0 0 1-10 0c0-3 2-6 5-9z" />
      <path d="M12 12v6" />
    </>
  ),
  grain: (
    <>
      <path d="M12 21V8" />
      <path d="M12 8c0-3 2-5 4-5 0 3-2 5-4 5zM12 8c0-3-2-5-4-5 0 3 2 5 4 5zM12 13c0-2.5 2-4.5 4-4.5 0 2.5-2 4.5-4 4.5zM12 13c0-2.5-2-4.5-4-4.5 0 2.5 2 4.5 4 4.5z" />
    </>
  ),
  bag: (
    <>
      <path d="M6 3h12l-1 18H7z" />
      <path d="M6.5 8h11" />
    </>
  ),
  jar: (
    <>
      <rect x="6" y="7" width="12" height="14" rx="2" />
      <path d="M8 3h8v4H8z" />
    </>
  ),
  coconut: (
    <>
      <circle cx="12" cy="13" r="7" />
      <path d="M9 11.5a3 3 0 0 1 6 0" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z" />
      <path d="M5 19l8-8" />
    </>
  ),
  fish: (
    <>
      <path d="M3 12c3-4.5 7-6 11-6 3 0 5.5 2.5 7 6-1.5 3.5-4 6-7 6-4 0-8-1.5-11-6z" />
      <path d="M3 12l-1-4M3 12l-1 4" />
      <circle cx="16" cy="11" r="0.6" />
    </>
  ),
  carrot: (
    <>
      <path d="M15 9l-9.5 9.5a1.5 1.5 0 0 1-2-2L13 7a2.8 2.8 0 0 1 2 2z" />
      <path d="M15 9c1.5-1.5 4-2 6-1M13 7c1.5-1.5 2-4 1-6M15 9l3-3" />
      <path d="M8 13l1.5 1.5M10.5 10.5l1.5 1.5" />
    </>
  ),
  snowflake: (
    <>
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10" />
      <path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5M4 10.5L7 9.5 6 6.5M20 13.5L17 14.5l1 3M4 13.5l3 1-1 3M20 10.5l-3-1 1-3" />
    </>
  ),
};

export default function Icon({ name, size = 20, strokeWidth = 2.2, className, style }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      style={style}
    >
      {PATHS[name]}
    </svg>
  );
}
