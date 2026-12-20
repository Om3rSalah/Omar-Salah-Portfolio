import { projects, socials } from '../data/content'
import Reveal from './Reveal'
import { DemoLink, GithubLink, Icon, TechChip } from './ui'

const cardBase =
  'group rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low p-gutter-xl transition-colors duration-card-hover ease-card-hover hover:bg-light-surface-container dark:hover:bg-dark-surface-container overflow-hidden'
const imgFrame =
  'rounded-lg overflow-hidden bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant'
const imgBase =
  'w-full object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-[1.03]'

function Stack({ items }) {
  return (
    <div className="flex flex-wrap items-center gap-gutter-xs pt-gutter-xs">
      {items.map((s) => (
        <TechChip key={s}>{s}</TechChip>
      ))}
    </div>
  )
}

function FeaturedCard({ p }) {
  return (
    <article className={`${cardBase} h-full flex flex-col justify-between gap-gutter-lg`}>
      <header className="flex flex-col gap-gutter-sm">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {p.category}
          </span>
          <div className="flex items-center gap-gutter-sm">
            <DemoLink  rel="noopener noreferrer" target="_blank" href={p.demo} />
            <GithubLink  rel="noopener noreferrer" target="_blank" href={p.github} />
          </div>
        </div>
        <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">{p.title}</h2>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
          {p.description}
        </p>
        <Stack items={p.stack} />
      </header>
      <div className={imgFrame}>
        <img src={p.image} alt={p.imageAlt} className={`${imgBase} h-64`} />
      </div>
    </article>
  )
}

function MediumCard({ p }) {
  return (
    <article className={`${cardBase} h-full flex flex-col justify-between gap-gutter-lg`}>
      <header className="flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {p.category}
        </span>
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">{p.title}</h2>
          <div className="flex items-center gap-gutter-sm">
            <DemoLink href={p.demo} />
            <GithubLink href={p.github} />
          </div>
        </div>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
          {p.description}
        </p>
        <Stack items={p.stack} />
      </header>
      <div className={imgFrame}>
        <img src={p.image} alt={p.imageAlt} className={`${imgBase} h-64`} />
      </div>
    </article>
  )
}

function WideCard({ p }) {
  return (
    <article className={`${cardBase} h-full grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center`}>
      <div className="md:col-span-6 flex flex-col justify-between gap-gutter-md h-full">
        <header className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {p.category}
          </span>
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">{p.title}</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            {p.description}
          </p>
          <Stack items={p.stack} />
        </header>
        <footer className="flex items-center gap-gutter-sm pt-gutter-sm">
          <DemoLink href={p.demo} />
          <GithubLink href={p.github} />
        </footer>
      </div>
      <div className={`md:col-span-6 ${imgFrame}`}>
        <img src={p.image} alt={p.imageAlt} className={`${imgBase} h-56`} />
      </div>
    </article>
  )
}

function GithubArchiveCard() {
  return (
    <a
      href={socials.github}
      target="_blank"
      rel="noopener noreferrer"
      className="group h-full rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low p-gutter-xl flex flex-col justify-between gap-gutter-lg transition-colors duration-card-hover ease-card-hover hover:bg-light-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
    >
      <header className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between">
          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Open Source
          </span>
          <Icon
            name="arrow_outward"
            className="text-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>
        <h2 className="font-headline text-headline-sm text-light-primary-container dark:text-dark-primary">
          More on GitHub
        </h2>
      </header>
      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
        Browse source code, backend APIs, database schemas, and ongoing full-stack experiments.
      </p>
    </a>
  )
}

export default function Projects() {
  const [aurum, nexus, italks] = projects

  return (
    <section id="projects" className="pb-section-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Each card reveals on its own as it scrolls in */}
        <Reveal className="lg:col-span-7">
          <FeaturedCard p={aurum} />
        </Reveal>
        <Reveal className="lg:col-span-5" delay={120}>
          <MediumCard p={nexus} />
        </Reveal>
        <Reveal className="lg:col-span-8">
          <WideCard p={italks} />
        </Reveal>
        <Reveal className="lg:col-span-4" delay={120}>
          <GithubArchiveCard />
        </Reveal>
      </div>
    </section>
  )
}
