const iconProps = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function SwapIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M4 8h13l-3-3" />
      <path d="M20 16H7l3 3" />
    </svg>
  )
}

export function BookIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
      <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H19v3H6.5A2.5 2.5 0 0 1 4 20.5z" />
      <path d="M8 7.5h7" />
    </svg>
  )
}

export function LaptopIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <rect x="4" y="5" width="16" height="10" rx="2" />
      <path d="M2 19h20" />
      <path d="M9.5 19h5" />
    </svg>
  )
}

export function CalculatorIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <rect x="5" y="3" width="14" height="18" rx="2.5" />
      <path d="M8 7h8" />
      <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
      <path d="M8.5 15h.01M12 15h.01M15.5 15h.01" />
    </svg>
  )
}

export function BackpackIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M6 9a6 6 0 0 1 12 0v9a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" />
      <path d="M9 9V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V9" />
      <path d="M9 13h6" />
      <path d="M9 16.5h6" />
    </svg>
  )
}

export function SearchIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.2-3.2" />
    </svg>
  )
}

export function MenuIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function CloseIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function ChevronRightIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="m9 5 7 7-7 7" />
    </svg>
  )
}

export function ArrowRightIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

export function CheckIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  )
}

export function ShieldIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M12 3 5 6v6c0 4.2 2.9 7.8 7 9 4.1-1.2 7-4.8 7-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

export function TagIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M20.5 12.5 12 21 3 12V4h8z" />
      <path d="M7.5 8h.01" />
    </svg>
  )
}

export function UsersIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
      <path d="M16 5.5a3 3 0 0 1 0 5.8" />
      <path d="M17.5 14.5A5.5 5.5 0 0 1 20.5 20" />
    </svg>
  )
}

export function MapPinIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" />
      <path d="M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
    </svg>
  )
}

export function MailIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

export function PhoneIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M6 3h3l1.5 4-2 1.5a12 12 0 0 0 5 5L15 11.5 19 13v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4 5.2 2 2 0 0 1 6 3z" />
    </svg>
  )
}

export function ClockIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  )
}

export function SparkIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.8L12 18.5 10.2 12.6 4.5 10.8 10.2 9z" />
    </svg>
  )
}

export function HeartIcon({ filled = false, ...props }) {
  return (
    <svg {...iconProps} fill={filled ? 'currentColor' : 'none'} {...props}>
      <path d="M12 20s-7.5-4.3-7.5-9.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 3.1C19.5 15.7 12 20 12 20z" />
    </svg>
  )
}

export function MessageIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M20 12.5c0 3.6-3.6 6.5-8 6.5a9.6 9.6 0 0 1-2.6-.35L4.5 20.5l1.2-3.3A6.4 6.4 0 0 1 4 12.5C4 8.9 7.6 6 12 6s8 2.9 8 6.5z" />
    </svg>
  )
}

export function StarIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4L4.2 9.7l5.4-.8z" />
    </svg>
  )
}

export function LogoMark(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M4 9h12l-3-3.5" />
      <path d="M20 15H8l3 3.5" />
    </svg>
  )
}
