export function PortalIcon({ id }: { id: string }) {
  switch (id) {
    case "aadhaar":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <rect width="44" height="44" x="2" y="2" rx="10" fill="#fff" fillOpacity="0.15" />
          <path
            d="M24 10C17.37 10 12 15.37 12 22C12 25.5 13.5 28.6 15.9 30.7L18.4 28.2C16.6 26.6 15.5 24.4 15.5 22C15.5 17.3 19.3 13.5 24 13.5C28.7 13.5 32.5 17.3 32.5 22C32.5 24.4 31.4 26.6 29.6 28.2L32.1 30.7C34.5 28.6 36 25.5 36 22C36 15.37 30.63 10 24 10Z"
            fill="#fff"
          />
          <path
            d="M24 16C20.69 16 18 18.69 18 22C18 23.8 18.8 25.4 20.1 26.5L22.2 24.4C21.8 23.7 21.5 22.9 21.5 22C21.5 20.6 22.6 19.5 24 19.5C25.4 19.5 26.5 20.6 26.5 22C26.5 22.9 26.2 23.7 25.8 24.4L27.9 26.5C29.2 25.4 30 23.8 30 22C30 18.69 27.31 16 24 16Z"
            fill="#fff"
          />
          <path
            d="M24 28C22.34 28 21 29.34 21 31V37C21 37.55 21.45 38 22 38H26C26.55 38 27 37.55 27 37V31C27 29.34 25.66 28 24 28Z"
            fill="#fff"
          />
        </svg>
      );
    case "pan":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <rect x="5" y="10" width="38" height="28" rx="4" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" />
          <circle cx="15" cy="22" r="5" fill="#fff" />
          <rect x="24" y="16" width="14" height="3" rx="1.5" fill="#fff" />
          <rect x="24" y="22" width="10" height="3" rx="1.5" fill="#fff" />
          <path d="M10 32C10 29.5 13 28.5 15 28.5C17 28.5 20 29.5 20 32" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          <path d="M24 30H37" stroke="#fff" strokeWidth="2" strokeDasharray="2 2" strokeLinecap="round" />
        </svg>
      );
    case "voter":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <rect x="8" y="18" width="32" height="22" rx="4" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" />
          <rect x="18" y="10" width="12" height="8" rx="2" fill="#fff" />
          <path d="M14 28L21 34L34 21" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "driving":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <circle cx="24" cy="24" r="16" stroke="#fff" strokeWidth="3" fill="#fff" fillOpacity="0.15" />
          <circle cx="24" cy="24" r="5" fill="#fff" />
          <path d="M24 13V19M24 29V35M13 24H19M29 24H35" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "vehicle":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <path d="M8 26L13 16H35L40 26V35H36V32H12V35H8V26Z" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="15" cy="30" r="3.5" fill="#fff" />
          <circle cx="33" cy="30" r="3.5" fill="#fff" />
          <path d="M14 24H34M13 19H35" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "ayushman":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <path d="M24 6L38 12V22C38 31 32 38 24 42C16 38 10 31 10 22V12L24 6Z" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="21" y="16" width="6" height="16" rx="2" fill="#fff" />
          <rect x="16" y="21" width="16" height="6" rx="2" fill="#fff" />
        </svg>
      );
    case "eshram":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <path d="M12 24C12 17.37 17.37 12 24 12C30.63 12 36 17.37 36 24V28H12V24Z" fill="#fff" fillOpacity="0.25" stroke="#fff" strokeWidth="2.5" />
          <rect x="8" y="28" width="32" height="4" rx="2" fill="#fff" />
          <path d="M22 12V8H26V12" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="35" r="3" fill="#fff" />
        </svg>
      );
    case "kisan":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <circle cx="15" cy="32" r="5" stroke="#fff" strokeWidth="2.5" />
          <circle cx="34" cy="30" r="7" stroke="#fff" strokeWidth="2.5" />
          <path d="M15 32H27L30 20H20L15 26V32Z" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M24 14V20M27 15L23 20" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "epfo":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <rect x="8" y="8" width="32" height="32" rx="4" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" />
          <path d="M18 16H30M18 22H27M18 28H24" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="30" cy="28" r="4.5" fill="#fff" />
        </svg>
      );
    case "passport":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <rect x="10" y="7" width="28" height="34" rx="4" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" />
          <circle cx="24" cy="22" r="7" stroke="#fff" strokeWidth="2" />
          <path d="M17 22H31M24 15C26 18 26 26 24 29M24 15C22 18 22 26 24 29" stroke="#fff" strokeWidth="1.5" />
          <rect x="16" y="33" width="16" height="2" rx="1" fill="#fff" />
        </svg>
      );
    case "gas":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <rect x="14" y="15" width="20" height="24" rx="5" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" />
          <rect x="19" y="9" width="10" height="6" rx="2" stroke="#fff" strokeWidth="2" />
          <path d="M24 5V9M21 9H27" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          <path d="M24 21C22 24 21 26 21 28C21 29.6 22.3 31 24 31C25.7 31 27 29.6 27 28C27 26 26 24 24 21Z" fill="#fff" />
        </svg>
      );
    case "solar":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <polygon points="10,24 38,24 34,38 14,38" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="24" y1="24" x2="24" y2="38" stroke="#fff" strokeWidth="2" />
          <line x1="12" y1="31" x2="36" y2="31" stroke="#fff" strokeWidth="2" />
          <circle cx="24" cy="13" r="5" fill="#fff" />
        </svg>
      );
    case "ration":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <path d="M14 18C14 14 18 10 24 10C30 10 34 14 34 18L37 38H11L14 18Z" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M24 20V32M21 24L24 22L27 24M21 28L24 26L27 28" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="10" r="2.5" fill="#fff" />
        </svg>
      );
    case "certificate":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <rect x="10" y="8" width="28" height="32" rx="3" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" />
          <line x1="16" y1="16" x2="32" y2="16" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          <line x1="16" y1="21" x2="28" y2="21" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          <circle cx="30" cy="29" r="4.5" fill="#fff" />
        </svg>
      );
    case "scholarship":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <polygon points="24,10 40,18 24,26 8,18" fill="#fff" fillOpacity="0.25" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M14 22V31C14 34 18 37 24 37C30 37 34 34 34 31V22" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "msme":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <path d="M8 38V16L18 24V16L28 24V16L38 24V38H8Z" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="16" y="28" width="6" height="10" rx="1" fill="#fff" />
          <rect x="26" y="28" width="6" height="10" rx="1" fill="#fff" />
        </svg>
      );
    case "npci":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <circle cx="24" cy="24" r="16" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" />
          <path d="M21 16L15 28H23L21 34L31 22H23L27 16H21Z" fill="#fff" />
        </svg>
      );
    case "cibil":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <path d="M9 29C9 18.5 17.5 10 28 10C34.4 10 40.1 13.2 43.5 18" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 28L32 18" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="24" cy="28" r="4" fill="#fff" />
        </svg>
      );
    case "lic":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <path d="M24 8C18 8 14 14 14 20C14 26 24 36 24 36C24 36 34 26 34 20C34 14 30 8 24 8Z" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" />
          <circle cx="24" cy="19" r="4.5" fill="#fff" />
        </svg>
      );
    case "telecom":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <rect x="14" y="8" width="20" height="32" rx="4" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" />
          <line x1="21" y1="13" x2="27" y2="13" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="34" r="2.5" fill="#fff" />
        </svg>
      );
    case "housing":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <path d="M8 22L24 8L40 22V38H12V22" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="20" y="26" width="8" height="12" rx="1" fill="#fff" />
        </svg>
      );
    case "sanitation":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <circle cx="16" cy="24" r="8" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" />
          <circle cx="32" cy="24" r="8" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" />
          <path d="M20 20C22 17 26 17 28 20" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "disability":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <circle cx="24" cy="12" r="4" fill="#fff" />
          <path d="M24 18V28L31 34M24 25H32M24 28H18" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="21" cy="31" r="7" stroke="#fff" strokeWidth="2.5" />
        </svg>
      );
    case "certificates-state":
    case "bihar-rtps":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <rect x="10" y="7" width="28" height="34" rx="3" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" />
          <path d="M16 17H32M16 23H28" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M16 32L21 37L33 27" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "jobs-central":
    case "bihar-jobs":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <rect x="7" y="15" width="34" height="24" rx="4" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" />
          <path d="M17 15V11C17 9 19 7 21 7H27C29 7 31 9 31 11V15" stroke="#fff" strokeWidth="2.5" />
          <path d="M7 25H41" stroke="#fff" strokeWidth="2.5" />
          <rect x="21" y="22" width="6" height="6" rx="1" fill="#fff" />
        </svg>
      );
    case "admit-results":
    case "bihar-board":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <polygon points="24,9 42,17 24,25 6,17" fill="#fff" fillOpacity="0.25" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M14 21V32C14 35 18 38 24 38C30 38 34 35 34 32V21" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M42 17V29" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "pension-schemes":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <path d="M24 39C14 32 9 26.5 9 19.5C9 13.5 13.5 9 19 9C21.5 9 23.2 10 24 11.5C24.8 10 26.5 9 29 9C34.5 9 39 13.5 39 19.5C39 26.5 34 32 24 39Z" fill="#fff" fillOpacity="0.25" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
    case "bihar-bhumi":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <path d="M24 42C24 42 10 30 10 19C10 11 16 6 24 6C32 6 38 11 38 19C38 30 24 42 24 42Z" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="24" cy="19" r="5" fill="#fff" />
        </svg>
      );
    case "bihar-student":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <path d="M10 12C14 10 20 10 24 13C28 10 34 10 38 12V36C34 34 28 34 24 37C20 34 14 34 10 36V12Z" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M24 13V37" stroke="#fff" strokeWidth="2.5" />
        </svg>
      );
    case "census":
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
          <circle cx="18" cy="16" r="4.5" fill="#fff" />
          <path d="M10 32C10 27 14 24 18 24C22 24 26 27 26 32" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="31" cy="18" r="3.5" fill="#fff" />
          <path d="M27 32C27 28.5 30 26 33 26C36 26 39 28.5 39 32" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}
