import Reveal from './Reveal'

export default function Hero() {
  return (
    <section className="pt-section-sm pb-section-lg md:pt-section-lg md:pb-section-lg text-center flex flex-col items-center gap-gutter-lg">
      <Reveal as="p" className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
        Hi there! I&apos;m
      </Reveal>

      <div className="flex flex-col items-center gap-gutter-xs">
        <Reveal
          as="h1"
          delay={100}
          className="font-display text-display-xl-mobile md:text-display-xl text-lavender-accent dark:text-dark-secondary text-balance"
        >
          Omar Salah.
        </Reveal>
        <Reveal
          as="p"
          delay={200}
          className="font-display text-display-xl-mobile md:text-display-xl text-light-primary-container dark:text-dark-primary text-balance"
        >
          I build modern web experiences.
        </Reveal>
      </div>

      <Reveal
        as="p"
        delay={320}
        className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl text-pretty"
      >
        I&apos;m a Full-Stack Developer passionate about building modern, responsive, and scalable web
        applications. I enjoy turning ideas into functional digital products.
      </Reveal>
    </section>
  )
}
