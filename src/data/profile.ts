import javaSymbol from '../assets/tech-java-symbol.png'
import javaSymbol2x from '../assets/tech-java-symbol@2x.png'
import springBoot from '../assets/tech/springboot.svg'
import hibernate from '../assets/tech/hibernate.svg'
import postgresql from '../assets/tech/postgresql.svg'
import redis from '../assets/tech/redis.svg'
import docker from '../assets/tech/docker.svg'
import kubernetes from '../assets/tech/kubernetes.svg'
import pulumi from '../assets/tech/pulumi.svg'
import typescript from '../assets/tech/typescript.svg'
import nestjs from '../assets/tech/nestjs.svg'
import grafana from '../assets/tech/grafana.svg'

// `cta` marks the item the header draws as a button; the footer lists it like the others.
export const nav: { id: string; label: string; cta?: boolean }[] = [
  { id: 'about', label: 'About' }, { id: 'services', label: 'Services' }, { id: 'experience', label: 'Experience' },
  { id: 'blog', label: 'Blog' }, { id: 'faq', label: 'FAQ' }, { id: 'contacts', label: 'Get in touch', cta: true },
]

export const social = {
  linkedin: 'https://www.linkedin.com/in/osvaldas-bernatavicius',
  facebook: 'https://www.facebook.com/oosvas',
  github: 'https://github.com/osber1',
  email: 'osvaldas.bernatavicius@gmail.com',
}

interface FlowNode { name: string; text: string; parts?: string[] }

/** A case study. Client work can be added with no diagram and no links. */
export interface Project {
  name: string
  kind: string
  summary: string
  diagram?: { source: FlowNode; targets: (FlowNode & { via: string })[] }
  points: { title: string; text: string }[]
  stack: string[]
  links: { label: string; href: string }[]
}

interface Job {
  years: string
  company: string
  current?: boolean
  roles: { title: string; years?: string }[]
  summary?: string
}

export const profile = {
  brand: { wordmark: 'OSVALDAS B.', logoSvg: null as string | null },   // set to logo-form.svg import to use Figma "FORM"
  name: 'Osvaldas Bernatavičius',
  hero: {
    title: 'Back-end systems and APIs, built and maintained',
    intro: {
      lead: 'I’m Osvaldas Bernatavičius, a senior software engineer.',
      text: 'Through GILOSA Studio I plan, build, test and deploy back-\u2060end systems for clients, using AI tools.', // \u2060 stops a line break inside "back-end"
    },
    actions: [
      { label: 'Get in touch', href: '#contacts', variant: 'primary' as const },
      { label: 'What I do', href: '#services', variant: 'light' as const },
    ],
    // Shown on the laptop. Keep lines under 36 characters so they fit the screen.
    screen: {
      request: 'GET /availability',
      status: '200 OK',
      response: { status: 'open', billing: 'hourly', builds: ['APIs', 'back-end'], works_with_ai: true },
    },
  },
  services: {
    title: 'What I do for clients',
    items: [
      { title: 'Plan and build', text: 'Back-end systems and APIs, mostly in Java and Spring Boot, or in TypeScript and NestJS, with PostgreSQL and Redis behind them.' },
      { title: 'Test and deploy', text: 'Automated tests, then deployment with Docker and Kubernetes. Infrastructure is written as code in Pulumi and monitored in Grafana.' },
      { title: 'Maintain', text: 'Ongoing maintenance after the launch, by the same person who built it.' },
    ],
    note: 'Billed hourly, with clear timelines.',
  },
  about: {
    title: 'About me',
    text: 'I’m a senior software engineer at VIALET. I also run GILOSA Studio, where I build back-end systems for clients.',
  },
  technologies: { title: 'Technologies I work with',
    items: [
      { name: 'Java', src: javaSymbol, src2x: javaSymbol2x as string | undefined },
      { name: 'Spring Boot', src: springBoot, src2x: undefined },
      { name: 'Hibernate', src: hibernate, src2x: undefined },
      { name: 'PostgreSQL', src: postgresql, src2x: undefined },
      { name: 'Redis', src: redis, src2x: undefined },
      { name: 'Docker', src: docker, src2x: undefined },
      { name: 'Kubernetes', src: kubernetes, src2x: undefined },
      { name: 'Pulumi', src: pulumi, src2x: undefined },
      { name: 'TypeScript', src: typescript, src2x: undefined },
      { name: 'NestJS', src: nestjs, src2x: undefined },
      { name: 'Grafana', src: grafana, src2x: undefined },
    ] },
  // `summary` is optional: one line about the work in that job.
  experience: { title: 'Experience', items: [
    { years: '2026 to now', company: 'VIALET', current: true, roles: [{ title: 'Senior Software Engineer' }],
      summary: 'Back-end services for a core banking platform, event-driven integrations between them, and AI-assisted tooling for the engineering teams.' },
    { years: '2022 to now', company: 'GILOSA Studio', current: true, roles: [{ title: 'Freelance Java Developer' }],
      summary: 'Back-end systems and APIs for clients, from planning to ongoing maintenance.' },
    { years: '2021 to 2026', company: '4finance', roles: [
      { title: 'Senior Java Developer', years: '2024–2026' },
      { title: 'Java Developer', years: '2022–2024' },
      { title: 'Junior Java Developer', years: '2021–2022' },
    ],
      summary: 'Designed, built and maintained Java systems, and looked into how AI could improve productivity.' },
    { years: '2020 to 2021', company: 'International Business Settlement', roles: [{ title: 'Junior Java Developer' }],
      summary: 'Connected payment channels to the company’s system, and built microservices that automate payments and client onboarding.' },
  ] as Job[] },
  certification: { name: 'Oracle Certified Professional: Java SE 11 Developer', date: 'September 2022' },
  contact: {
    title: 'Let’s build something new together',
    text: 'I’m open for new projects. Email is the fastest way to reach me.',
    buttons: [
      { label: 'Email me', href: `mailto:${social.email}`, variant: 'primary' as const },
      { label: 'LinkedIn', href: social.linkedin, variant: 'light' as const },
      { label: 'GitHub', href: social.github, variant: 'light' as const },
    ],
  },
  blog: {
    title: 'Blog', count: 4, more: 'Read the post',
    linksNote: 'I also keep a list of tools, cheat sheets and blogs that I use.', linksLabel: 'See all links',
  },
  links: { title: 'Useful links' },
  projects: { title: 'Projects', homeTitle: 'Demo project', more: 'See how it works', items: [
    {
      name: 'Loans platform',
      kind: 'Demo project',
      summary: 'A lending back end where people register, confirm their email, take a loan and postpone it.',
      diagram: {
        source: { name: 'Back-office', text: 'Clients, loans and postponements', parts: ['PostgreSQL', 'Redis'] },
        targets: [
          { via: 'HTTP: check this loan', name: 'Risk checker', text: 'Approves or rejects each loan' },
          { via: 'RabbitMQ: send this email', name: 'Notification service', text: 'Emails the activation link' },
        ],
      },
      points: [
        { title: 'The problem', text: 'No loan may open without a risk check, and no activation email may get lost, even when another service is down.' },
        { title: 'What I built', text: 'Three Spring Boot services. If the risk checker is down, the loan waits and is checked again later. Emails are saved with the client’s data first, then retried until the queue accepts them.' },
        { title: 'How it stays reliable', text: 'Tests run against real services in containers. Every change goes through static analysis, coverage checks and a security scan.' },
      ],
      stack: ['Java 25', 'Spring Boot', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Docker', 'Kubernetes', 'Argo CD', 'Prometheus', 'Grafana'],
      links: [
        { label: 'Application code', href: 'https://github.com/osber1/loans' },
        { label: 'Infrastructure code', href: 'https://github.com/osber1/loans-infra' },
      ],
    },
  ] as Project[] },
  stats: [
    { value: '6+', label: 'years as a software engineer' },
    { value: '4+', label: 'years of freelance work' },
  ],
  faq: {
    title: 'Common questions',
    items: [
      { q: 'What do you work with?', a: 'Mostly back-end systems in Java with Spring Boot, Hibernate, PostgreSQL and Redis, deployed with Docker and Kubernetes. Lately I also build with TypeScript, NestJS and Pulumi, and I use AI tools in my work.' },
      { q: 'Are you available for freelance work?', a: 'Yes. I run GILOSA Studio, where I plan, build, test and deploy back-end systems and APIs for clients.' },
      { q: 'What does freelance work with you look like?', a: 'Hourly billing with clear timelines and ongoing maintenance after the launch.' },
      { q: 'How can I contact you?', a: 'Email is the fastest. You can also find me on LinkedIn and GitHub. All three are linked below.' },
    ],
  },
  footer: { text: 'Osvaldas Bernatavičius, senior software engineer with more than 6 years of experience.',
    quickTitle: 'Quick links', socialTitle: 'Social media', company: 'GILOSA MB', rights: 'All rights reserved' },
}
