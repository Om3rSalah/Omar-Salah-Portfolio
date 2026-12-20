import Reveal from './Reveal'
import { SectionLabel } from './ui'

export default function About() {
  return (
    <section
      id="about"
      className="py-section-lg border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <Reveal className="lg:col-span-4 flex flex-col gap-gutter-sm">
          <SectionLabel>About</SectionLabel>
          <h2 className="font-headline text-headline-lg text-light-primary-container dark:text-dark-primary text-balance">
            From database schema to polished interface.
          </h2>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-8 flex flex-col gap-gutter-md">
          <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface max-w-prose text-pretty">
            I&apos;m Omar Salah, a Full-Stack Developer and Computer Science graduate from Beni-Suef University. I
            focus on building complete web applications where reliable backend architecture meets clean, responsive
            user interfaces.
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            Whether designing relational schemas in PostgreSQL, structuring REST APIs with Node.js and Express, or
            crafting interactive frontends in React and Next.js, I care about writing maintainable code and
            delivering products that feel effortless to use.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
