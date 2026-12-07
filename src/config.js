// Edit these values to update links across the whole site.
export const contact = {
  name: 'Ramesh Kumar',
  email: 'josarun1601@gmail.com',
  github: 'https://github.com/SamRamesh1601',
  linkedin: 'https://www.linkedin.com/in/ramesh-kumar-0136aa227/',
  whatsapp: '919360908285', // country code + number, digits only
  // Put your PDF at public/Ramesh-Kumar-Resume.pdf (or change the name here).
  resume: 'Ramesh-Kumar-Resume.pdf',
}

export const skills = [
  { title: 'Frontend', items: ['React.js', 'Vue.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Material UI', 'Tailwind CSS'] },
  { title: 'Backend', items: ['Node.js', 'Fastify', 'Python', 'Django', 'REST APIs'] },
  { title: 'Mobile', items: ['React Native'] },
  { title: 'Database', items: ['MySQL', 'MongoDB', 'Firebase'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Google Maps API', 'Twilio', 'SendGrid'] },
]

// Source links are left empty: all three projects are private.
export const projects = [
  {
    title: 'Field Service Management Platform',
    tag: 'Business platform',
    mock: 'dashboard',
    desc: 'A business management platform for handling leads, appointments, engineer assignments, vehicle management, job conversion, and third-party operations.',
    tech: ['React.js', 'Node.js', 'Fastify', 'MySQL', 'Knex.js', 'Material UI'],
    source: '',
  },
  {
    title: 'HR Management System',
    tag: 'Web app',
    mock: 'table',
    desc: 'An HR solution covering employee management, leave management, payroll processing, and attendance tracking.',
    tech: ['React.js', 'Python', 'REST APIs', 'SQL'],
    source: '',
  },
  {
    title: 'Face Authentication Attendance System',
    tag: 'Computer vision',
    mock: 'face',
    desc: 'An attendance system that uses facial recognition and computer vision to automate employee attendance tracking.',
    tech: ['Python', 'Flask', 'OpenCV', 'MediaPipe', 'Firebase', 'SQLAlchemy'],
    source: '',
  },
]

export const services = [
  { title: 'Custom Website Development', desc: 'Fast, responsive websites built around your brand and business goals.' },
  { title: 'Full Stack Application Development', desc: 'Web apps designed and built end to end, from database to interface.' },
  { title: 'React Native Mobile Applications', desc: 'Mobile apps for iOS and Android from a single codebase.' },
  { title: 'Backend & API Development', desc: 'Secure, well-documented REST APIs and services your apps can rely on.' },
  { title: 'Website Bug Fixing', desc: 'Track down and fix broken features, layout issues and performance problems.' },
  { title: 'Ongoing Maintenance & Support', desc: 'Updates, monitoring and quick fixes so your product keeps running smoothly.' },
]

export const experience = [
  {
    role: 'Full Stack Developer',
    company: 'Tigeen Computing',
    place: 'Hyderabad',
    dates: 'Oct 2024 – Nov 2026',
    points: [
      'Built web and mobile products with Laravel, React, Vue and React Native across 13+ projects.',
      'Created a secure in-house app distribution service that replaced third-party tools and direct APK sharing.',
      'Improved app performance with native modules and published a custom open-source package.',
      'Shipped the TH app, now used by about 256 people and reported to cut manual work by roughly 90%.',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'iCore Software Systems',
    points: [
      'Developed full stack applications and automated business workflows.',
      'Built mobile applications and integrated third-party APIs.',
      'Designed and managed relational and document databases.',
    ],
  },
  {
    role: 'Python Developer Intern',
    company: 'iCore Software Systems',
    points: [
      'Wrote Python services and built APIs.',
      'Worked on computer vision and facial recognition features.',
    ],
  },
]
