import { navLinks, socials } from '../data/content'
import { Icon } from './ui'

const desktopLink =
  'font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change'
const mobileLink =
  'font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change'
const iconBtn =
  'inline-flex items-center justify-center w-9 h-9 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change'

function Wordmark() {
  return (
    <svg
      width="76"
      height="28"
      viewBox="0 0 76 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-lavender-accent dark:text-dark-secondary"
      aria-hidden="true"
    >
      <path d="M13.5 6.2C7.8 6.2 3.8 11.1 3.8 16.9C3.8 21.6 7.1 24.4 11.4 24.4C17.2 24.4 21.4 19.3 21.4 13.4C21.4 8.9 18.1 6.2 13.5 6.2ZM11.8 21.7C8.9 21.7 6.9 19.7 6.9 16.5C6.9 12.1 9.8 8.9 13.3 8.9C16.3 8.9 18.3 10.9 18.3 13.9C18.3 18.4 15.3 21.7 11.8 21.7Z" fill="currentColor" />
      <path d="M24.2 24L26.9 11.6H29.6L29.1 13.8C30.3 12.1 31.9 11.3 33.7 11.3C35.7 11.3 37 12.3 37.5 14C38.8 12.2 40.6 11.3 42.6 11.3C45.3 11.3 47 13.1 46.4 16.1L44.7 24H41.8L43.4 16.6C43.8 14.8 43 13.8 41.4 13.8C39.8 13.8 38.4 15 37.9 17.2L36.4 24H33.5L35.1 16.6C35.5 14.8 34.7 13.8 33.1 13.8C31.5 13.8 30.1 15 29.6 17.2L28.1 24H24.2Z" fill="currentColor" />
      <path d="M56.8 24.3C55.1 24.3 54 23.4 53.8 22.1C52.6 23.6 50.9 24.4 49 24.4C46.3 24.4 44.5 22.5 44.5 19.6C44.5 15.2 47.8 11.3 52.3 11.3C54.1 11.3 55.4 12.1 56 13.3L56.4 11.6H59.2L57 21.3C56.8 21.9 57.1 22.2 57.6 22.2C58 22.2 58.3 22.1 58.7 21.9L58.3 24C57.8 24.2 57.3 24.3 56.8 24.3ZM50.1 22C52.2 22 54.1 19.9 54.6 17.4C54.9 15.3 53.8 13.8 51.8 13.8C49.5 13.8 47.6 16.2 47.6 19.1C47.6 20.9 48.6 22 50.1 22Z" fill="currentColor" />
      <path d="M60.2 24L62.9 11.6H65.6L65 14.2C66.1 12.3 67.6 11.3 69.5 11.3C70 11.3 70.4 11.4 70.8 11.5L70.1 14.3C69.6 14.2 69.2 14.1 68.7 14.1C66.8 14.1 65.2 15.6 64.6 18.2L63.3 24H60.2Z" fill="currentColor" />
      <circle cx="72.5" cy="22.2" r="2" fill="currentColor" />
    </svg>
  )
}

function GithubIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

export default function Navbar({ isDark, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-30 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur border-b border-transparent">
      <nav
        aria-label="Primary"
        className="max-w-6xl mx-auto px-page-margin py-gutter-lg flex items-center justify-between gap-gutter-md"
      >
        <div className="hidden md:flex items-center gap-gutter-lg">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className={desktopLink}>
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#"
          aria-label="Omar Salah Home"
          className="inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded-sm px-gutter-xs"
        >
          <Wordmark />
        </a>

        <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm">
          <a href={socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconBtn}>
            <GithubIcon />
          </a>
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconBtn}>
            <LinkedinIcon />
          </a>

          <span className="h-4 w-px bg-light-outline-variant dark:bg-dark-outline-variant mx-gutter-xs" aria-hidden="true" />

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className={`${iconBtn} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary`}
          >
            <Icon name={isDark ? 'dark_mode' : 'light_mode'} className="text-[20px]" />
          </button>
        </div>
      </nav>

      <div className="md:hidden flex items-center justify-center gap-gutter-lg pb-gutter-sm px-page-margin">
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} className={mobileLink}>
            {l.label}
          </a>
        ))}
      </div>
    </header>
  )
}
