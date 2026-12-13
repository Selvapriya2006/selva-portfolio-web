export const profile = {
  name: 'Selvapriya',
  role: 'Cyber Security Engineer · AI Enthusiast',
  tagline: 'Final Year B.E. Computer Science & Engineering (Cyber Security)',
  location: 'Chengalpattu, Tamil Nadu',
  address: 'No. 10,Anna Nagar Street , Kannagapattu , Thirupporur, Chengalpattu, Tamil Nadu – 603110',
  email: 'selvapriyak312@gmail.com',
  phone: '+91 93632 56013',
  phoneHref: 'tel:+919363256013',
  github: 'https://github.com/selvapriya2006',
  linkedin: 'https://www.linkedin.com/in/selvapriya-k-155900294',
  resume: '/Selvapriya-Resume.pdf',
}

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#profiles', label: 'Profiles' },
  { href: '#contact', label: 'Contact' },
]

export const skillGroups = [
  {
    title: 'Programming & Web',
    icon: 'code',
    skills: ['Python', 'HTML', 'CSS', 'JavaScript', 'SQL (basic)', 'Firebase', 'Git & GitHub'],
  },
  {
    title: 'AI & Generative AI',
    icon: 'brain',
    skills: ['Generative AI', 'Prompt Engineering', 'ChatGPT', 'Microsoft Copilot'],
  },
  {
    title: 'Cyber Security',
    icon: 'shield',
    skills: ['Cyber Security', 'Kali Linux', 'Nmap', 'Burp Suite', 'Wireshark'],
  },
  {
    title: 'Tools',
    icon: 'terminal',
    skills: ['VS Code', 'GitHub', 'Postman', 'Firebase', 'ChatGPT', 'Microsoft Copilot'],
  },
]

export const interests = ['Agentic AI', 'Generative AI', 'Cyber Security', 'Web Development', 'Blockchain Technology']

export const projects = [
  {
    title: 'DNA Encryption & Decryption System',
    year: '2023',
    description:
      'A secure data encryption and decryption system inspired by DNA sequence encoding, focused on cryptography and data security.',
    image: '/projects/dna-encryption.png',
    tags: ['Python', 'Django', 'MySQL', 'Cryptography'],
    github: 'https://github.com/selvapriya2006',
  },
  {
    title: 'Predictive Maintenance (IBM)',
    year: '2024',
    description:
      'A machine learning model that predicts equipment failures and optimises maintenance schedules, with a focus on data analysis and reliability improvement.',
    image: '/projects/predictive-maintenance.png',
    tags: ['Python', 'Machine Learning', 'Django', 'MySQL'],
    github: 'https://github.com/selvapriya2006',
  },
  {
    title: 'Movie Online Ticket Booking Website',
    year: '2025',
    description:
      'A full-stack web app with a responsive Bootstrap UI, interactive seat booking, and secure user authentication.',
    image: '/projects/movie-booking.png',
    tags: ['Angular', 'Django', 'MySQL', 'Bootstrap'],
    github: 'https://github.com/selvapriya2006',
  },
  {
  title: 'Blockchain Based Application',
  year: '2026',
  description:
    'A Python-based blockchain application demonstrating core blockchain concepts such as block creation, hash generation, secure data storage, and block linking. Designed to showcase transparency, data integrity, security, and immutability in distributed systems.',
  image: '/projects/blockchain.png',
  tags: ['Python', 'Blockchain', 'SHA-256', 'Security'],
  github: 'https://github.com/selvapriya2006',
},
{
  title: 'PYTHON-AI Virtual Assistant',
  year: '2026',
  description:
    'An AI-powered web application developed using Python and Flask that processes voice and text commands to perform tasks such as YouTube video searching and Gmail email composition. The system uses natural language command processing to provide an interactive and intelligent user experience.',
  image: '/projects/python-ai.png',
  tags: ['Python', 'Flask', 'AI', 'HTML', 'CSS', 'JavaScript'],
  github: 'https://github.com/selvapriya2006',
},
{
  title: 'AutoRedX - Autonomous Cyber Threat Simulation Agent',
  year: '2026',
  description:
    'A Streamlit-based security assessment platform that performs reconnaissance, vulnerability analysis, risk scoring, and automated report generation. The system uses multiple agents including ReconAgent, AnalysisAgent, ReportAgent, and Orchestrator to automate cybersecurity assessment workflows and store results using SQLite.',
  image: '/projects/autoredx.png',
  tags: ['Python', 'Streamlit', 'Cybersecurity', 'SQLite', 'Nmap', 'AI'],
  github: 'https://github.com/selvapriya2006',
},
]

export const agentSteps = [
  { title: 'Ingest', detail: 'Collects logs, alerts, and threat feeds from SIEM sources', icon: 'database' },
  { title: 'Analyse', detail: 'LLM agent correlates events and maps them to MITRE ATT&CK', icon: 'brain' },
  { title: 'Investigate', detail: 'Tool-calling agents query VirusTotal, WHOIS, and Nmap', icon: 'search' },
  { title: 'Respond', detail: 'Generates an incident report and recommends containment', icon: 'shield' },
]

export const certifications = [
  { title: 'Google Cybersecurity Professional Certificate', issuer: 'Google · Coursera', year: '2025' },
  { title: 'Certified in Cybersecurity (CC)', issuer: 'ISC2', year: '2025' },
  { title: 'Introduction to Cyber Security', issuer: 'Cisco Networking Academy', year: '2024' },
  { title: 'Ethical Hacking Essentials', issuer: 'EC-Council', year: '2024' },
  { title: 'Python for Data Science & AI', issuer: 'IBM', year: '2024' },
  { title: 'AWS Cloud Practitioner Essentials', issuer: 'Amazon Web Services', year: '2023' },
]

export const experiences = [
  {
    role: 'Network Security Tracker for Content, SIM & URL Blocking',
    company: 'Cyber Crime Wing · Tamil Nadu Cyber Crime Police Station',
    period: 'Jun 01 — Jul 31, 2026',
    type: 'Offline · Team project · 1-month internship',
    points: [
      'Developed a centralised dashboard for monitoring content filtering, SIM activations, and URL blocking through a network gateway.',
      'Integrated a centralised server and database for efficient security event tracking, analysis, and visualisation.',
    ],
  },
  {
    role: 'Cyber Security Image Tracking',
    company: 'Pinacle Lab',
    period: 'Sep 16 — Oct 16, 2025',
    type: 'Online · 1-month internship',
    points: [
      'Implemented RSA and DSA-based encryption techniques for secure data protection and authentication.',
      'Developed an image/photo tracking module to monitor and manage image-related activities securely.',
    ],
  },
]

export const education = [
  {
    school: 'Dhanalakshmi Srinivasan College of Engineering and Technology',
    degree: 'B.E. Computer Science and Engineering (Cyber Security)',
    period: '2023 — 2027',
    score: 'CGPA 7.61 / 10',
  },
  {
    school: 'Government Girls Higher Secondary School, Thirupporur',
    degree: 'Higher Secondary Education',
    period: '2021 — 2023',
    score: '7.3 / 10',
  },
]

export const codingProfiles = [
  { name: 'GitHub', handle: '@selvapriya', stat: 'Open-source security tools', href: 'https://github.com/selvapriya2006', icon: 'github' },
  { name: 'LinkedIn', handle: 'in/selvapriya-k-155900294', stat: 'Professional network', href: 'https://www.linkedin.com/in/selvapriya-k-155900294', icon: 'linkedin' },
  { name: 'LeetCode', handle: 'selvapriya', stat: 'Data structures & algorithms', href: 'https://leetcode.com/selvapriya', icon: 'code' },
  { name: 'TryHackMe', handle: 'selvapriya', stat: 'Hands-on security labs', href: 'https://tryhackme.com/p/selvapriya', icon: 'flag' },
]
