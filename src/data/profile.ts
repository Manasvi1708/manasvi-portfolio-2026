// Central, editable content. Everything here comes from your resume / brief; empty arrays render a tidy "coming soon" state.
export const site = {
  name: 'Manasvi Mahesh Gome',
  logo: 'MANASVI.',
  email: 'gomemanasvi@gmail.com',
  linkedin: 'https://www.linkedin.com/in/manasvi-gome-2952b0417/',
  github: 'https://github.com/Manasvi1708',
  location: 'Dombivli, Maharashtra, India',
  resume: '/resume/Manasvi-Mahesh-Gome-Resume.pdf',
  photo: '/images/manasvi-profile.jpg', // replace this file to change the portrait
  // Set show:true yourself when you want the status badge to appear.
  availability: { show: false, label: 'Open to internship opportunities' },
}

export const nav = [
  { to: '/', label: 'Home' }, { to: '/about', label: 'About' }, { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' }, { to: '/contact', label: 'Contact' },
]

export type Skill = { name: string; learning?: boolean }
// learning: true = beginner level / used in only one project. Keep this honest.
export const skills: { group: string; items: Skill[] }[] = [
  { group: 'Programming languages', items: [{ name: 'Java' }, { name: 'Python' }, { name: 'JavaScript' }, { name: 'C' }, { name: 'C++' }] },
  { group: 'Frontend development', items: [{ name: 'HTML5' }, { name: 'CSS3' }, { name: 'React' }, { name: 'Responsive design' }] },
  { group: 'Backend development', items: [{ name: 'Node.js' }, { name: 'Express.js' }, { name: 'REST APIs' }, { name: 'Authentication' }, { name: 'Spring Boot', learning: true }, { name: 'FastAPI', learning: true }] },
  { group: 'Databases', items: [{ name: 'MongoDB' }, { name: 'MySQL' }, { name: 'Firebase' }, { name: 'Qdrant', learning: true }] },
  { group: 'AI / ML / Generative AI', items: [{ name: 'Python ML (NumPy, Pandas, Matplotlib, Scikit-learn)' }, { name: 'Retrieval-Augmented Generation', learning: true }, { name: 'LlamaIndex', learning: true }, { name: 'Streamlit', learning: true }, { name: 'Generative AI', learning: true }] },
  { group: 'IoT and hardware', items: [{ name: 'ESP32' }, { name: 'ECG and pulse-oximetry sensors' }] },
  { group: 'Tools and platforms', items: [{ name: 'Git' }, { name: 'GitHub' }, { name: 'VS Code' }, { name: 'PyCharm' }, { name: 'Postman' }, { name: 'Docker', learning: true }] },
]

export const experience = [{
  org: 'Sapphire Infocom Pvt. Ltd.', role: 'Software Engineer Intern', period: 'August 2026 – Present',
  note: 'Unpaid academic internship / tie-up arranged through my college. I am building a full-stack MERN project on an assigned topic.',
  points: [
    'Team Leader of four on CureLink, a digital appointment and health-record portal (MongoDB, Express.js, React, Node.js), currently in progress.',
    'Developing backend APIs, designing and managing the database, implementing authentication and contributing to the UI.',
    'Project goals include online appointment booking with availability checks, role-based access and electronic medical records.',
  ],
}]

export const leadership = [
  { role: 'General Secretary', org: 'ACCES Committee', period: '2026–27' },
  { role: 'Vice President', org: 'ACCES Committee', period: '2026–27' },
  { role: 'Event Head', org: 'ACCES Committee', period: '2025–26' },
  { role: 'Cultural Secretary (former)', org: 'Student Council', period: '2025–26' },
]

export const achievements = [
  { title: 'Department Rank 1', detail: 'Computer Engineering: First Year (2024–25) and Second Year (2025–26).' },
  { title: 'Overall Year-Cohort Rank 1', detail: 'Overall rank 1 across the year cohort (separate from the department rank).' },
  { title: 'CGPA 8.63', detail: 'Current overall CGPA from F.E. to S.E. (2024–2026); T.E. in progress.' },
  { title: '1st Prize', detail: 'College mini-project presentation: AI-Based Energy Consumption Analyzer & Bill Generator (Project Leader).' },
  { title: '2nd Prize', detail: 'IP-SAKTI at the GV-HAX college hackathon, scored 85/100.' },
]

export const stats = [
  { value: 8.63, decimals: 2, label: 'Current CGPA' },
  { value: 2, decimals: 0, label: 'Years ranked 1st in department' },
  { value: 2, decimals: 0, label: 'Competition prizes' },
  { value: 4, decimals: 0, label: 'Leadership roles' },
]

export const education = [
  { title: 'SSC, Maharashtra State Board', meta: '2022 · 87.80%' },
  { title: 'HSC, Maharashtra State Board', meta: '2024 · 69%' },
  { title: 'B.E. Computer Engineering, University of Mumbai', meta: 'Third year, Semester V · Expected 2028 · CGPA 8.63' },
]

export const featuredCert = {
  title: 'AWS Educate: Introduction to Generative AI', type: 'Training Badge', issuer: 'Amazon Web Services Training and Certification',
  url: 'https://www.credly.com/badges/8eaaa9eb-b4f3-42cd-95bf-d823d8908d30/public_url',
  image: '', // add e.g. '/images/aws-genai-badge.png' once you place the badge image in public/images
}
export const otherCerts = ['Adobe Design Fundamentals with AI (97.5%)', 'Adobe Digital Productivity (90%)', 'IBM SkillsBuild', 'MS-CIT (96/100)', 'Java Full Stack Development, Success Classes of Engineering', 'Currently learning: Machine Learning, Success Classes of Engineering']

export const interests: string[] = [
  'Full-Stack Development',
  'Artificial Intelligence & Machine Learning',
  'Generative AI & RAG Systems',
  'Internet of Things (IoT)',
  'Creative Technology',
]
