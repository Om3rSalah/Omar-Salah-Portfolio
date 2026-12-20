import { socials } from '../data/content'
import Reveal from './Reveal'
import { Icon } from './ui'
import { FaLinkedinIn } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaTelegramPlane } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";
import { PiReadCvLogoBold } from "react-icons/pi";
import toast from 'react-hot-toast';


const copyTelegram = ()=>{
  const telegramUsername = '@Omar5alah';
  navigator.clipboard.writeText(telegramUsername);
  toast.success('Telegram username copied to clipboard!', {
    duration: 2000,
    position: 'top-center',
    style: {
      background: '#333',
      color: '#fff',
      fontSize: '14px',
      padding: '10px 20px',
      borderRadius: '5px',
    },
  });
}


const secondaryBtn =
  'inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary'

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-section-lg border-t border-light-outline-variant dark:border-dark-outline-variant text-center flex flex-col items-center gap-gutter-lg"
    >
      <Reveal className="flex flex-col items-center gap-gutter-sm">
        <h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-primary-container dark:text-dark-primary text-balance">
          Have a project in mind?
        </h2>
        <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
          Let&apos;s create something meaningful together.
        </p>
      </Reveal>

      <Reveal delay={150} className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-xs">
        <a
          href={socials.linkedin}
          target='_blank'
          className="inline-flex items-center gap-gutter-sm rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container dark:hover:bg-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
        >
          <FaLinkedinIn />
          <span>LinkedIn</span>
        </a>

        <a  onClick={() => copyTelegram()} target="_blank" rel="noopener noreferrer" className={`${secondaryBtn} relative cursor-pointer`}>
          <FaTelegramPlane/>
          <span>Telegram</span>
          <Icon name="arrow_outward" className="text-[16px]" />
        </a>

        <a href={socials.github} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
          <FaGithub/>
          <span>GitHub</span>
          <Icon name="arrow_outward" className="text-[16px]" />
        </a>

        <a href='/public/Omar_Salah_Resume.pdf' target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
          <PiReadCvLogoBold/>
          <span>Resume</span>
          <MdOutlineFileDownload/>
        </a>

      </Reveal>
    </section>
  )
}
