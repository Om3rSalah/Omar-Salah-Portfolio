export default function Footer() {
  return (
    <footer className="max-w-6xl mx-auto px-page-margin py-gutter-xl border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
        Omar Salah — Full-Stack Developer
      </p>
      <a
        href="#"
        className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
      >
        Back to top
      </a>
    </footer>
  )
}
