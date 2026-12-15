/**
 * All site copy and settings live here, so updating the portfolio never means touching layout code.
 *
 * CONTACT: fill in any channel below and it appears on the site automatically.
 * Leave a value as '' to hide it. Nothing here is invented: only add details you want public.
 */
export const contact = {
  email: '', // e.g. 'hello@example.com'
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-handle'
  fiverr: '', // e.g. 'https://www.fiverr.com/your-handle'
  github: 'https://github.com/Shawal-cell',
  location: 'Gujrat, Punjab, Pakistan',
  availability: 'Open to remote projects and international collaboration',
}

export const site = {
  name: 'Malik Shawal Ali',
  studio: 'Shawal Digital Studio',
  url: 'https://shawal-cell.github.io/shawal-portfolio/',
  role: 'Technology Professional | Digital Product Creator | Creative Web Developer',
}

export const career = [
  {
    period: 'Sep 2026 – present',
    title: 'Manager, Smart Safe Cities',
    org: 'Punjab Safe Cities Authority, Rawalpindi',
  },
  {
    period: 'Dec 2025 – Aug 2026',
    title: 'Manager',
    org: 'Punjab Safe Cities Authority, Sheikhupura',
  },
  {
    period: '2023 – 2025',
    title: 'Police Technical Officer',
    org: 'Punjab Safe Cities Authority, including a period as Acting Manager, Gujrat Safe City',
  },
  {
    period: '2018 – 2023',
    title: 'Police Communication Officer',
    org: 'Punjab Safe Cities Authority, NOC/SOC operations, Lahore',
  },
]

export const credentials = [
  'BSc Computer Systems Engineering (MUST), PEC-registered engineer',
  'Cisco CCNA Routing & Switching',
  'Huawei HCIP Datacom',
  'EC-Council Certified Ethical Hacker (CEH)',
]

export const sideWork = [
  { period: 'Since 2019', text: 'Online technical trainer and tutor for networking and cybersecurity students' },
  { period: 'Since 2016', text: 'Freelance designer on Fiverr' },
]

export type SkillGroup = { name: string; items: string[] }

/** Skills with years of professional use behind them. */
export const established: SkillGroup[] = [
  {
    name: 'Technology and infrastructure',
    items: ['IT operations management', 'Command-and-control centre operations', 'Team leadership and on-site supervision'],
  },
  {
    name: 'Networking and cybersecurity',
    items: ['Routing and switching (CCNA, HCIP Datacom)', 'NOC/SOC monitoring and escalation', 'Security fundamentals (CEH)'],
  },
  {
    name: 'Technical project management',
    items: ['Coordinating multi-team technology work', 'Reporting to senior stakeholders', 'Training and onboarding staff'],
  },
  {
    name: 'Design and teaching',
    items: ['Graphic design for clients since 2016', 'Teaching networking and security online since 2019'],
  },
]

/** Skills being built now, shown honestly as in progress. */
export const developing: SkillGroup[] = [
  { name: 'Web development', items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'] },
  { name: 'Digital product development', items: ['Browser games', 'Static web apps', 'Product launches on GitHub Pages'] },
  { name: 'Automation and scripting', items: ['Python scripting', 'GitHub Actions'] },
  { name: 'SEO and web performance', items: ['Technical SEO', 'Structured data', 'Lighthouse audits'] },
]

export type Project = {
  slug: string
  name: string
  summary: string
  details: string[]
  tech: string[]
  status: 'Live' | 'In development'
  repo: string
  demo?: string
  thumb: string
  thumbAlt: string
}

export const projects: Project[] = [
  {
    slug: 'playrush',
    name: 'PlayRush Reaction Challenge',
    summary: 'A reaction time test that runs in the browser. Wait for cyan, tap, and get your time in milliseconds.',
    details: [
      'Five rounds per session with randomized start delays from 1.5 to 4.5 seconds.',
      'Timing starts on the frame that paints the cyan pad, and uses the tap event’s own timestamp.',
      'Early taps are caught; fastest tap, best average and recent sessions are saved in the browser.',
      'Share results through the device share sheet or clipboard. No backend, accounts or tracking.',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'GitHub Pages'],
    status: 'Live',
    repo: 'https://github.com/Shawal-cell/playrush-reaction-test',
    demo: 'https://shawal-cell.github.io/playrush-reaction-test/',
    thumb: 'playrush-thumb.png',
    thumbAlt: 'PlayRush reaction pad flashing cyan with the word Tap',
  },
  {
    slug: 'portfolio',
    name: 'This portfolio',
    summary: 'The site you are on: a static React portfolio with light and dark themes and an interactive network hero.',
    details: [
      'All copy and contact settings live in one content file, so updates need no layout changes.',
      'The hero network canvas pauses when off screen and stays still for visitors who prefer reduced motion.',
      'Built and deployed automatically by GitHub Actions on every push.',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Canvas', 'GitHub Actions'],
    status: 'Live',
    repo: 'https://github.com/Shawal-cell/shawal-portfolio',
    demo: 'https://shawal-cell.github.io/shawal-portfolio/',
    thumb: 'portfolio-thumb.png',
    thumbAlt: 'Portfolio hero with a glowing network of connected nodes',
  },
]

export type Concept = {
  key: 'mystery' | 'vibe' | 'creator' | 'surprise' | 'play' | 'launch'
  name: string
  line: string
  stage: 'Live' | 'Next up' | 'Concept'
}

export const studio: Concept[] = [
  { key: 'play', name: 'PlayRush', line: 'Browser mini-games you can play in seconds. The Reaction Challenge is live.', stage: 'Live' },
  { key: 'mystery', name: 'MysteryVerse', line: 'Interactive detective games: read the clues, question suspects, close the case.', stage: 'Next up' },
  { key: 'creator', name: 'CreatorLab', line: 'Free, fast tools for digital creators that work right in the browser.', stage: 'Next up' },
  { key: 'vibe', name: 'VibeCheck', line: 'Personality quizzes made for sharing with friends.', stage: 'Concept' },
  { key: 'surprise', name: 'SurpriseMe', line: 'Personalised celebration pages for birthdays and milestones.', stage: 'Concept' },
  { key: 'launch', name: 'WebLaunch', line: 'Modern website templates for small businesses.', stage: 'Concept' },
]

export const services = [
  {
    group: 'Build',
    intro: 'New sites and products, designed and coded from scratch.',
    items: [
      'Custom website development',
      'Landing pages',
      'Interactive web applications',
      'Website redesigns',
      'Custom digital products',
    ],
  },
  {
    group: 'Improve',
    intro: 'Make an existing site faster and easier to find.',
    items: ['Performance optimisation', 'Technical SEO'],
  },
  {
    group: 'Advise',
    intro: 'Practical guidance drawn from years running technology operations.',
    items: ['Automation solutions', 'Technology and infrastructure consultation'],
  },
]
