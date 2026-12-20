import Reveal from './Reveal'
import { SectionLabel } from './ui'

const labelCls = 'font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant'
const titleCls = 'font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface'
const textCls =
  'font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty'

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-section-lg border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <Reveal className="lg:col-span-4 flex flex-col gap-gutter-sm">
          <SectionLabel>Background</SectionLabel>
          <h2 className="font-headline text-headline-lg text-light-primary-container dark:text-dark-primary">
            Experience &amp; Education.
          </h2>
        </Reveal>

        <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
          <Reveal
            delay={100}
            className="pb-gutter-lg border-b border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs"
          >
            <span className={labelCls}>Education</span>
            <h3 className={titleCls}>B.Sc. in Computer Science — Beni-Suef University</h3>
            <p className={textCls}>
              Built a strong academic foundation in software engineering, data structures, algorithms, and database
              systems.
            </p>
          </Reveal>


          <Reveal delay={220} className="flex flex-col gap-gutter-xs">
            <span className={labelCls}>Engineering Practice</span>
            <h3 className={titleCls}>Full-Stack Web Development</h3>
            <p className={textCls}>
              Designing and shipping end-to-end web applications—combining React and Next.js interfaces with
              Node.js, Express.js, Socket.io, PostgreSQL, Prisma, and MongoDB backends.
            </p>
          </Reveal>

          
        </div>
      </div>
    </section>
  )
}
