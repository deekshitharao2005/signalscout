function base(props) {
  return {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    ...props,
  }
}

export function IconDashboard(props) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="3.5" width="7" height="9" rx="1.3" />
      <rect x="13.5" y="3.5" width="7" height="5" rx="1.3" />
      <rect x="13.5" y="11.5" width="7" height="9" rx="1.3" />
      <rect x="3.5" y="15.5" width="7" height="5" rx="1.3" />
    </svg>
  )
}

export function IconLeads(props) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="4" width="17" height="16" rx="1.5" />
      <line x1="3.5" y1="9" x2="20.5" y2="9" />
      <line x1="7" y1="13" x2="14" y2="13" />
      <line x1="7" y1="16.5" x2="11.5" y2="16.5" />
    </svg>
  )
}

export function IconPlanner(props) {
  return (
    <svg {...base(props)}>
      <circle cx="6" cy="6" r="2.1" />
      <circle cx="6" cy="18" r="2.1" />
      <circle cx="18" cy="12" r="2.1" />
      <path d="M6 8.1V15.9" />
      <path d="M7.9 6.9L16.2 11" />
      <path d="M16.2 13L7.9 17.1" />
    </svg>
  )
}

export function IconQueue(props) {
  return (
    <svg {...base(props)}>
      <path d="M4 6.5h16" />
      <path d="M4 12h16" />
      <path d="M4 17.5h10" />
      <circle cx="19" cy="17.5" r="2" />
    </svg>
  )
}

export function IconSettings(props) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2.4M12 18.1v2.4M4.6 7.3l2.1 1.2M17.3 15.5l2.1 1.2M4.6 16.7l2.1-1.2M17.3 8.5l2.1-1.2M3.5 12h2.4M18.1 12h2.4" />
    </svg>
  )
}

export function IconSearch(props) {
  return (
    <svg {...base(props)}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <line x1="15.3" y1="15.3" x2="20" y2="20" />
    </svg>
  )
}

export function IconClose(props) {
  return (
    <svg {...base(props)}>
      <line x1="5" y1="5" x2="19" y2="19" />
      <line x1="19" y1="5" x2="5" y2="19" />
    </svg>
  )
}

export function IconChevronRight(props) {
  return (
    <svg {...base(props)}>
      <polyline points="9 5 16 12 9 19" />
    </svg>
  )
}

export function IconCheck(props) {
  return (
    <svg {...base(props)}>
      <polyline points="5 12.5 9.5 17 19 6.5" />
    </svg>
  )
}

export function IconPause(props) {
  return (
    <svg {...base(props)}>
      <rect x="6" y="4.5" width="4" height="15" rx="1" />
      <rect x="14" y="4.5" width="4" height="15" rx="1" />
    </svg>
  )
}

export function IconX(props) {
  return (
    <svg {...base(props)}>
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  )
}

export function IconExternal(props) {
  return (
    <svg {...base(props)}>
      <path d="M14 5h5v5" />
      <path d="M19 5L10 14" />
      <path d="M17 13v5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 5 18V9A1.5 1.5 0 0 1 6.5 7.5H11" />
    </svg>
  )
}

export function IconClock(props) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M12 7.6V12l3.1 1.9" />
    </svg>
  )
}

export function IconBolt(props) {
  return (
    <svg {...base(props)}>
      <polygon points="12.5 3 6 13.5 11 13.5 9.5 21 18 10 13 10 12.5 3" />
    </svg>
  )
}
