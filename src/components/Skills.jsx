import { skillGroups } from '../data/content'
import Reveal from './Reveal'
import { Icon, SectionLabel, SkillChip } from './ui'

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-section-lg border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="flex flex-col gap-gutter-xl">
        <Reveal className="flex flex-col gap-gutter-xs">
          <SectionLabel>Technical Stack</SectionLabel>
          <h2 className="font-headline text-headline-lg text-light-primary-container dark:text-dark-primary">
            Tools &amp; technologies I work with.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 100} className="h-full">
              <article className="h-full rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">
                <header className="flex items-center gap-gutter-sm">
                  <Icon name={group.icon} className="text-[20px] text-light-secondary dark:text-dark-secondary" />
                  <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    {group.title}
                  </h3>
                </header>
                <div className="flex flex-wrap gap-gutter-sm">
                  {group.items.map((item) => (
                    <SkillChip key={item}>{item}</SkillChip>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
