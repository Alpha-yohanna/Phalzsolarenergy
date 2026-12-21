const paths = {
  home: <><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 9.5V20h13V9.5" /><path d="m12.8 11-2.3 3.5h3L11.2 18" /></>,
  factory: <><path d="M3 20V9l6 4V9l6 4V4h5v16Z" /><path d="M7 16.5h2M12 16.5h2" /></>,
  battery: <><rect x="3" y="7" width="16" height="10" rx="2" /><path d="M22 10.5v3M7 10.5v3M11 10.5v3" /></>,
  carport: <><path d="M2 9 22 4" /><path d="M5 8.3V20M19 4.8V20" /><path d="M8 17v-3l1.5-2.5h5L16 14v3Z" /></>,
  water: <><path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11Z" /><path d="M9.5 14.5A2.5 2.5 0 0 0 12 17" /></>,
  light: <><path d="M6 21V5a2 2 0 0 1 2-2h6" /><path d="M13 3h6l1.5 4h-9Z" /><path d="M16 10.5v2M12.5 10l-1 2M19.5 10l1 2M3.5 21h5" /></>,
  camera: <><path d="m3 8 13-4 2 6-13 4Z" /><path d="m18 6.5 3 .5-1 3.5" /><path d="M9 13v4H4M4 14.5V20" /></>,
  portable: <><rect x="4" y="8" width="16" height="12" rx="2" /><path d="M8 8V5h8v3M8 16h3" /><path d="m14.5 11-1.5 3h2.5L14 17" /></>,
  maintenance: <path d="M14.7 6.3a4 4 0 0 0-5.3 5L3 17.7 6.3 21l6.4-6.4a4 4 0 0 0 5-5.3l-2.6 2.6-2.7-.7-.7-2.7Z" />,
  calculator: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8.5 7h7v3h-7ZM8.5 13.5h.01M12 13.5h.01M15.5 13.5h.01M8.5 17h.01M12 17h.01M15.5 17h.01" /></>,
  grid: <><rect x="4" y="4" width="6.5" height="6.5" rx="1.5" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" /></>,
  bank: <><path d="M3.5 9 12 4l8.5 5Z" /><path d="M6 12v5M10 12v5M14 12v5M18 12v5M3.5 20h17" /></>,
  arrow: <path d="M4 12h16M14 6l6 6-6 6" />,
  copy: <><rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2" /><path d="M15.5 5.5V5a1.5 1.5 0 0 0-1.5-1.5H5.5A2 2 0 0 0 3.5 5.5V14A1.5 1.5 0 0 0 5 15.5h.5" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  phone: <path d="M6.5 3h3l1.5 4.5-2 1.5a12 12 0 0 0 6 6l1.5-2L21 14.5v3A2.5 2.5 0 0 1 18.5 20C10.5 20 4 13.5 4 5.5A2.5 2.5 0 0 1 6.5 3Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  pin: <><path d="M12 21s7-6.3 7-11.5a7 7 0 0 0-14 0C5 14.7 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>,
  chat: <><path d="M4 5h16v11H11l-4.5 4v-4H4Z" /><path d="M8 9.5h8M8 12.5h5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" /><circle cx="12" cy="12" r="4" /><path d="M16.8 7.2h.01" /></>,
  facebook: <path d="M14 21v-8h3l.5-3.5H14V7.5c0-1.2.5-2 2-2h1.8V2.6A17 17 0 0 0 15.3 2.500C12.6 2.5 10.5 4 10.5 7v2.500H7.500V13h3v8Z" />,
  youtube: <><rect x="2.5" y="5" width="19" height="14" rx="4" /><path d="m10 9 5 3-5 3Z" /></>,
  tiktok: <path d="M13.5 3v12a3.75 3.75 0 1 1-3.75-3.750M13.5 3c.3 3 2.3 5 5.5 5.25" />,
  whatsapp: <><path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3.3 3.2Z" /><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1.2-1 .7a4.5 4.5 0 0 1-2-2l.7-1-1.2-2Z" /></>,
}

export default function Icon({ name, size = 24 }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}
