export function Icon({ name, className = '' }) {
  return (
    <span className={`material-symbols-outlined ${className}`} aria-hidden="true">
      {name}
    </span>
  )
}

export function TechChip({ children }) {
  return (
    <span className="inline-flex items-center rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant px-gutter-sm py-gutter-xs font-mono text-mono-sm">
      {children}
    </span>
  )
}

export function SkillChip({ children }) {
  return (
    <span className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-gutter-xs font-label text-label-md">
      {children}
    </span>
  )
}

export function DemoLink({ href }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface px-gutter-md py-gutter-xs font-label text-label-sm border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change"
    >
      <span>Live Demo</span>
      <Icon name="arrow_outward" className="text-[14px]" />
    </a>
  )
}

export function GithubLink({ href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant px-gutter-md py-gutter-xs font-label text-label-sm border border-light-outline-variant dark:border-dark-outline-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
    >
      <span>GitHub</span>
    </a>
  )
}

export function SectionLabel({ children }) {
  return (
    <span className="font-label text-label-md text-lavender-accent dark:text-dark-secondary">{children}</span>
  )
}
