import aurumImg from '../assets/Aurum Screen.png'
import nexusImg from '../assets/nexus.jpg'
import italksImg from '../assets/italks3.jpg'

export const navLinks = [
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export const socials = {
  github: 'https://github.com/Om3rSalah',
  linkedin: 'https://linkedin.com/in/om3rsalah',
  email: 'mailto:omarsalah@dev.com',
}

export const projects = [
  {
    id: 'aurum',
    category: 'E-Commerce Platform',
    title: 'AURUM',
    description:
      'A full-stack fashion e-commerce platform with curated collections, product filtering, cart state, and relational order management.',
    stack: ['React', 'Node.js', 'Express.js', 'Prisma', 'PostgreSQL'],
    image: aurumImg,
    imageAlt: 'Visual preview for AURUM fashion e-commerce platform',
    demo: 'https://aurum-e-commerce.onrender.com',
    github: "https://github.com/Om3rSalah/Aurum_E-Commerce",
  },
  {
    id: 'nexus',
    category: 'Social Media Platform',
    title: 'Nexus',
    description:
      'A full-stack social media application with user profiles, interactive post feeds, and community connections.',
    stack: ['Next.js', 'TypeScript', 'Express.js', 'MongoDB'],
    image: nexusImg,
    imageAlt: 'Visual preview for Nexus social media platform',
    demo: 'https://nexus-chi-pearl.vercel.app/',
    github: "https://github.com/Om3rSalah/nexus",
  },
  {
    id: 'italks',
    category: 'Real-Time Messaging',
    title: 'iTalks',
    description:
      'A real-time chat application built for instant messaging, live socket updates, and persistent conversation history.',
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    image: italksImg,
    imageAlt: 'Visual preview for iTalks real-time chat application',
    demo: 'https://italks.onrender.com/',
    github: "https://github.com/Om3rSalah/italks",
  },
]

export const skillGroups = [
  {
    icon: 'web',
    title: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  { icon: 'dns', title: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
  { icon: 'database', title: 'Databases', items: ['PostgreSQL', 'Prisma', 'MongoDB'] },
  { icon: 'build', title: 'Tools', items: ['Git', 'GitHub', 'Postman' , 'Docker'] },
]
