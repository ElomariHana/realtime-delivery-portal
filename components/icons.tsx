import * as React from "react";

export type LucideIcon = React.ComponentType<React.SVGProps<SVGSVGElement>>;

function createIcon(paths: React.ReactNode): LucideIcon {
  return function Icon({ className, ...props }) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
        {...props}
      >
        {paths}
      </svg>
    );
  };
}

export const Activity = createIcon(<><path d="M22 12h-4l-3 8-6-16-3 8H2" /></>);
export const ArrowRight = createIcon(<><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>);
export const Banknote = createIcon(<><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="12" cy="12" r="2" /><path d="M7 12h.01M17 12h.01" /></>);
export const BarChart3 = createIcon(<><path d="M3 3v18h18" /><path d="M7 16V9" /><path d="M12 16V5" /><path d="M17 16v-4" /></>);
export const Bell = createIcon(<><path d="M6 8a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9" /><path d="M10 21h4" /></>);
export const Bike = createIcon(<><circle cx="5.5" cy="17.5" r="3.5" /><circle cx="18.5" cy="17.5" r="3.5" /><path d="M12 6h3l-3 5 3 6M9 17l3-6H7" /></>);
export const Car = createIcon(<><path d="M5 12 7 7h10l2 5" /><rect x="3" y="12" width="18" height="7" rx="2" /><path d="M7 19v2M17 19v2" /></>);
export const CheckCircle2 = createIcon(<><circle cx="12" cy="12" r="9" /><path d="m9 12 2 2 4-5" /></>);
export const Chrome = createIcon(<><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="4" /><path d="M21.2 8H12M3.8 8 8.4 16M15.6 16l4.6-8" /></>);
export const Clock3 = createIcon(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>);
export const DollarSign = createIcon(<><path d="M12 2v20" /><path d="M17 5H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H6" /></>);
export const Filter = createIcon(<><path d="M3 5h18" /><path d="M6 12h12" /><path d="M10 19h4" /></>);
export const Github = createIcon(<><path d="M15 22v-4a4.8 4.8 0 0 0-1-3c3 0 6-1 6-6 0-1.3-.5-2.5-1.3-3.4.1-.3.5-1.7-.1-3.4 0 0-1-.3-3.5 1.3A12 12 0 0 0 8.9 3.5C6.4 1.9 5.4 2.2 5.4 2.2c-.6 1.7-.2 3.1-.1 3.4A5 5 0 0 0 4 9c0 5 3 6 6 6-.4.4-.8 1-.9 2" /><path d="M9 18c-4.5 2-5-2-7-2" /></>);
export const LayoutDashboard = createIcon(<><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></>);
export const LocateFixed = createIcon(<><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /><circle cx="12" cy="12" r="8" /></>);
export const MapPin = createIcon(<><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>);
export const MapPinned = MapPin;
export const Minus = createIcon(<><path d="M5 12h14" /></>);
export const Navigation = createIcon(<><path d="m3 11 19-9-9 19-2-8-8-2Z" /></>);
export const Package = createIcon(<><path d="m7.5 4.3 9 5.2" /><path d="M21 8.5v7l-9 5-9-5v-7l9-5 9 5Z" /><path d="M3.3 8.7 12 14l8.7-5.3" /><path d="M12 14v7" /></>);
export const PackageCheck = createIcon(<><path d="m7.5 4.3 9 5.2" /><path d="M21 8.5v7l-9 5-9-5v-7l9-5 9 5Z" /><path d="m9 13 2 2 4-5" /></>);
export const PackageCheckIcon = PackageCheck;
export const Phone = createIcon(<><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.5 1.7L7.8 9.7a16 16 0 0 0 6.5 6.5l1.3-1.3a2 2 0 0 1 1.7-.5l3 .5a2 2 0 0 1 1.7 2Z" /></>);
export const Plus = createIcon(<><path d="M12 5v14M5 12h14" /></>);
export const RadioTower = createIcon(<><path d="M4.9 16.1a10 10 0 0 1 0-8.2" /><path d="M19.1 7.9a10 10 0 0 1 0 8.2" /><path d="M8.5 13.5a5 5 0 0 1 0-3" /><path d="M15.5 10.5a5 5 0 0 1 0 3" /><path d="M12 12h.01M12 12v9" /></>);
export const Route = createIcon(<><circle cx="6" cy="19" r="3" /><circle cx="18" cy="5" r="3" /><path d="M9 19h4a5 5 0 0 0 0-10H9a3 3 0 0 1 0-6h6" /></>);
export const Search = createIcon(<><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></>);
export const Settings = createIcon(<><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2 3.4-.2-.1a1.7 1.7 0 0 0-2 .3 1.7 1.7 0 0 0-.5 1.7V22H9v-.2a1.7 1.7 0 0 0-.5-1.7 1.7 1.7 0 0 0-2-.3l-.2.1-2-3.4.1-.1A1.7 1.7 0 0 0 4.6 15 1.7 1.7 0 0 0 3 13.8H2v-3.6h1a1.7 1.7 0 0 0 1.6-1.2 1.7 1.7 0 0 0-.3-1.9l-.1-.1 2-3.4.2.1a1.7 1.7 0 0 0 2-.3A1.7 1.7 0 0 0 9 1.8V2h6v-.2a1.7 1.7 0 0 0 .5 1.7 1.7 1.7 0 0 0 2 .3l.2-.1 2 3.4-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1.2h1v3.6h-1A1.7 1.7 0 0 0 19.4 15Z" /></>);
export const ShoppingBag = createIcon(<><path d="M6 7h12l1 14H5L6 7Z" /><path d="M9 7a3 3 0 0 1 6 0" /></>);
export const Star = createIcon(<><path d="m12 2 3 6 6 .9-4.5 4.4 1.1 6.2L12 16.5 6.4 19.5l1.1-6.2L3 8.9 9 8l3-6Z" /></>);
export const Truck = createIcon(<><path d="M10 17H6a3 3 0 1 1-3-3V6h11v11" /><path d="M14 8h4l3 4v5h-3" /><circle cx="6" cy="17" r="2" /><circle cx="18" cy="17" r="2" /></>);
export const Users = createIcon(<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9" /><path d="M16 3.1a4 4 0 0 1 0 7.8" /></>);
