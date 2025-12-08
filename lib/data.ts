export const siteData = {
  name: 'Eduardo Hartz',
  firstName: 'EDUARDO',
  lastName: 'HARTZ',
  tagline: 'Hi! I\'m a student developer. Learn more about my work and skills below.',
  logo: '/logo.png',
  contactApi: 'https://example.com', // will add in future
}

export const aboutData = {
  image: '/me.png',
  greeting: 'Hello, I\'m',
  bio: [
    'I am a passionate full stack developer who was born in Brazil and grew up with a strong curiosity for how things work. I am currently in high school and pursuing computer science. I enjoy working across both front end and back end technologies.',

    'Outside of school and coding projects, I am often exploring new tools and frameworks, improving my skills through personal projects, or contributing to the tech community by helping others learn.',

    'I mostly work with web development technologies such as JavaScript, TypeScript, React, and Node.js. I mostly work on my personal projects, but I have also done freelance work for local businesses and organizations. I can build everything from small business websites to full-stack web applications with custom dashboards!',
  ],
  details: {
    location: 'Issaquah, Washington',
    experience: '5+ Years',
    email: 'me@eduardohartz.dev',
    availability: 'Freelance',
  },
}

export const skillsData = [
  { name: 'JavaScript', icon: '/icons/js.svg' },
  { name: 'TypeScript', icon: '/icons/ts.svg' },
  { name: 'React', icon: '/icons/react.svg' },
  { name: 'Node.js', icon: '/icons/nodejs.svg' },
  { name: 'Python', icon: '/icons/python.svg' },
  { name: 'Java', icon: '/icons/java.svg' },
  { name: 'HTML', icon: '/icons/html.svg' },
  { name: 'CSS', icon: '/icons/css.svg' },
  { name: 'Tailwind', icon: '/icons/tailwind.svg' },
  { name: 'Git', icon: '/icons/git.svg' },
  { name: 'Docker', icon: '/icons/docker.svg' },
  { name: 'Linux', icon: '/icons/linux.svg' },
  { name: 'AWS', icon: '/icons/aws.svg' },
  { name: 'Azure', icon: '/icons/azure.svg' },
  { name: 'Cloudflare', icon: '/icons/cloudflare.svg' },
  { name: 'Google Ads', icon: '/icons/gads.svg' },
  { name: 'Wordpress', icon: '/icons/wordpress.svg' },
  { name: 'Active Directory', icon: '/icons/ad.svg' },
]

export const projectsData = [
  {
    id: 1,
    title: 'FCCLA Chapter Website',
    description: 'A club website for the Issaquah FCCLA chapter, used by club members for information, school students for exposure, and the community for outreach.',
    image: '/works/issaquahfccla.webp?height=600&width=800',
    link: 'https://issaquahfccla.org',
    tags: ['TypeScript', 'React', 'Node.js'],
  },
  {
    id: 2,
    title: 'Club Attendance',
    description:
            'A full-stack attendance tracking web application designed to streamline the process of recording and managing attendance for clubs and organizations. It offers an intuitive interface for both administrators and members, ensuring accurate and efficient attendance management, as well as minute and volunteering tracking.',
    image: '/works/clubattendance.webp?height=600&width=800',
    link: 'https://github.com/eduardohartz/clubattendancefrontend',
    tags: ['TypeScript', 'React', 'Node.js', 'Prisma', 'MySQL', 'Tailwind CSS'],
  },
  {
    id: 3,
    title: 'Confessions',
    description:
            'This project was created as part of a mental health initiative focused on self-expression, vulnerability, and connection through honesty. It provides a safe and anonymous space for individuals to share what’s on their minds without fear of judgment, stigma, or exposure.',
    image: '/works/confessions.webp?height=600&width=800',
    link: 'https://confessions.top',
    tags: ['TypeScript', 'React', 'Node.js', 'Prisma', 'MySQL', 'Tailwind CSS'],
  },
  {
    id: 4,
    title: 'Minha Casa Minha Vida RS',
    description:
            'A website developed for a subsidized housing company in Rio Grande do Sul, Brazil, to facilitate the management and distribution of social housing under the Minha Casa Minha Vida program. The platform streamlines the application process for low-income families seeking affordable housing solutions.',
    image: '/works/mcmv.webp?height=600&width=800',
    link: 'https://minhacasaminhavidars.com.br',
    tags: ['TypeScript', 'React', 'Node.js', 'Form Control', 'Google Ads', 'Google Analytics'],
  },
  {
    id: 5,
    title: 'Capital Cia Imobiliaria',
    description:
            'Modern real estate company website for Capital Cia Imobiliaria in Brazil, showcasing property listings, services, and company information with a user-friendly interface and responsive design. Data is dynamically fetched from the company\'s CRM system I developed to ensure up-to-date property information.',
    image: '/works/capital.webp?height=600&width=800',
    link: 'https://capitalciaimobiliaria.com.br',
    tags: ['TypeScript', 'React', 'Node.js', 'Form Control', 'Google Ads', 'Google Analytics'],
  },
  {
    id: 6,
    title: 'File Vault',
    description:
            'A self-hostable, end-to-end encrypted file vault powered by passkeys and WebAuthn for secure authentication. It allows users to safely store and manage their files with robust encryption and modern security protocols.',
    image: '/works/vault.webp?height=600&width=800',
    link: 'https://github.com/eduardohartz/vault',
    tags: ['TypeScript', 'React', 'Node.js', 'Prisma', 'PostgreSQL', 'Tailwind CSS', 'WebAuthn', 'Pseudo-Random Function'],
  },
]

export const socialLinks = {
  github: 'https://github.com/eduardohartz',
  linkedin: 'https://linkedin.com/in/eduardohartz',
  email: 'mailto:me@eduardohartz.dev',
  dash: 'https://control.eduardohartz.dev',
}

export const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Works', href: '#works' },
  { name: 'Contact', href: '#contact' },
]
