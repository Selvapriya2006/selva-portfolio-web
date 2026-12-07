export const profile = {
  name: 'Selvapriya',
  role: 'Cyber Security Engineer · AI Enthusiast',
  tagline: 'Final Year B.E. Computer Science & Engineering (Cyber Security)',
  location: 'Tamil Nadu, India',
  email: 'selvapriya@example.com',
  github: 'https://github.com/selvapriya',
  linkedin: 'https://www.linkedin.com/in/selvapriya',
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
    title: 'AI-Powered Network Intrusion Detection',
    description:
      'A machine learning IDS trained on the NSL-KDD dataset that classifies live traffic as benign or malicious and raises real-time alerts on a monitoring dashboard.',
    image: '/projects/threat-detection.png',
    tags: ['Python', 'Scikit-learn', 'Wireshark', 'Flask'],
    github: 'https://github.com/selvapriya',
  },
  {
    title: 'PhishGuard: Phishing Email Detector',
    description:
      'An NLP-based classifier and browser extension that flags phishing emails and malicious URLs by analysing headers, links, and language patterns.',
    image: '/projects/phishing-ai.png',
    tags: ['NLP', 'Python', 'JavaScript', 'REST API'],
    github: 'https://github.com/selvapriya',
  },
  {
    title: 'CipherVault: Secure Password Manager',
    description:
      'A zero-knowledge password manager using AES-256 encryption, PBKDF2 key derivation, and two-factor authentication to keep credentials safe.',
    image: '/projects/secure-vault.png',
    tags: ['Cryptography', 'Java', 'SQL', '2FA'],
    github: 'https://github.com/selvapriya',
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
    role: 'Cyber Security Intern',
    company: 'SecureNet Solutions',
    period: 'Jun 2025 — Aug 2025',
    points: [
      'Performed vulnerability assessments on internal web apps using Burp Suite and Nmap.',
      'Documented findings mapped to OWASP Top 10 and helped remediate 20+ issues.',
    ],
  },
  {
    role: 'AI & Automation Intern',
    company: 'TechSpark Labs',
    period: 'Dec 2024 — Feb 2025',
    points: [
      'Built an LLM-powered agent to triage security alerts and summarise incidents.',
      'Reduced manual alert review time for the SOC team by automating log parsing.',
    ],
  },
  {
    role: 'Core Member · Cyber Security Club',
    company: 'College Technical Society',
    period: '2023 — Present',
    points: [
      'Organised CTF events and hands-on workshops on ethical hacking for 200+ students.',
      'Mentored juniors on Linux fundamentals and secure coding practices.',
    ],
  },
]

export const codingProfiles = [
  { name: 'GitHub', handle: '@selvapriya', stat: 'Open-source security tools', href: 'https://github.com/selvapriya', icon: 'github' },
  { name: 'LinkedIn', handle: 'in/selvapriya', stat: 'Professional network', href: 'https://www.linkedin.com/in/selvapriya', icon: 'linkedin' },
  { name: 'LeetCode', handle: 'selvapriya', stat: 'Data structures & algorithms', href: 'https://leetcode.com/selvapriya', icon: 'code' },
  { name: 'TryHackMe', handle: 'selvapriya', stat: 'Hands-on security labs', href: 'https://tryhackme.com/p/selvapriya', icon: 'flag' },
]
