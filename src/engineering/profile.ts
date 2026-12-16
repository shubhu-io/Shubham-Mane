export const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
export const github = 'https://github.com/shubhu-io'
export const challengePath = '90Days-Of-DevOps/tree/master/2026'
export const linkedin = 'https://www.linkedin.com/in/shubham-mane-dev/'
export const email = 'shubhamane10@gmail.com'
export const phone = '+91 7218306178'
export const phoneHref = 'tel:' + phone.replaceAll(' ', '')
export const resume = base + '/Shubham_Mane_Resume.pdf'
export const degree = 'B.Tech in Computer Science Engineering · P.E.S. College of Engineering, Aurangabad'
export const skills = {
  'Software Development': ['C#', 'ASP.NET Core', 'React', 'TypeScript', 'NestJS', 'SQLite'],
  Cloud: ['AWS', 'EC2', 'S3', 'VPC', 'IAM', 'RDS', 'CloudWatch', 'ELB', 'Auto Scaling'],
  DevOps: ['Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'Git', 'GitHub'],
  'Operating Systems': ['Ubuntu', 'RHEL', 'Amazon Linux', 'Windows', 'WSL'],
  'Programming & Scripting': ['Python', 'Bash', 'Java', 'JavaScript'],
  Databases: ['MySQL', 'MongoDB', 'PostgreSQL', 'Redis'],
  'Networking & Web Servers': ['TCP/IP', 'DNS', 'SSH', 'HTTP/HTTPS', 'Nginx', 'Apache', 'Tomcat'],
}
function badgeUrl(id: string) {
  return 'https://www.credly.com/badges/' + id + '/public_url'
}

export const badges = [
  {
    name: 'AI Skills Fest 2026', issuer: 'Microsoft', date: 'Jun 2026',
    url: badgeUrl('9c2c8f80-1da6-4ebb-9707-a9c17382add8'),
  },
  {
    name: 'Google IT Automation with Python Professional Certificate', issuer: 'Coursera', date: 'Apr 2026',
    url: badgeUrl('6f20cadd-f17b-4fff-bb2c-db79cdf1c88e'),
    previous: badgeUrl('f17989ee-86e3-4854-96cd-d687d284852d'),
  },
  {
    name: 'Explore Generative AI with the Vertex AI Gemini API', issuer: 'Google Cloud', date: 'Aug 2025',
    url: badgeUrl('1981c3c8-505a-4448-bc12-b606aeac4f0c'),
    post: 'https://www.linkedin.com/posts/shubham-mane-dev_explore-generative-ai-with-the-vertex-ai-activity-7358728838983405569-0LGE',
  },
  {
    name: 'Inspect Rich Documents with Gemini Multimodality and Multimodal RAG', issuer: 'Google Cloud', date: 'Aug 2025',
    url: badgeUrl('656bca48-ce77-4e03-ac07-aad8a73fff04'),
    post: 'https://www.linkedin.com/posts/shubham-mane-dev_googlecloudlearning-googlecloudskillbadge-activity-7358756053192265729-B8uA',
  },
  {
    name: 'Python for Data Science', issuer: 'IBM', date: 'May 2025',
    url: badgeUrl('6b4f156f-507d-40ce-811c-2b79b934d73d'),
  },
  {
    name: 'Google AI Essentials V1', issuer: 'Coursera', date: 'Apr 2025',
    url: badgeUrl('bdf8b4bd-1abc-4fc7-8f23-064aa0f05370'),
  },
]

export const courses = [
  'LinkedIn Learning · DevOps Foundations',
  'Forage · Wells Fargo Software Engineering Job Simulation',
  'Google · Using Python to Interact with the Operating System',
  'LinkedIn Learning · Learning GitHub',
]
export const credentials = [
  { name: 'OCI 2025 Certified Foundations Associate', details: 'Issued October 2025 · Expires October 2027' },
  { name: 'Oracle Cloud Infrastructure 2025 AI Foundations Associate' },
  { name: 'Oracle Data Platform 2025 Foundations Associate' },
]

export const socialProfiles = [
  { name: 'LinkedIn', url: linkedin, icon: 'linkedin-icon' },
  { name: 'GitHub', url: github, icon: 'github-icon' },
  { name: 'LeetCode', url: 'https://leetcode.com/u/INl1aAlk0A/', icon: 'leetcode' },
  { name: 'HackerRank', url: 'https://www.hackerrank.com/shubhamane10' },
  { name: 'DEV Community', url: 'https://dev.to/shubhxplore' },
  { name: 'Medium', url: 'https://medium.com/@shubhxplore', icon: 'medium-icon' },
  { name: 'Substack', url: 'https://substack.com/@shubhvibes' },
  { name: 'X / Twitter', url: 'https://x.com/shubh__m_', icon: 'x' },
  { name: 'Reddit', url: 'https://www.reddit.com/user/shubhu_m/', icon: 'reddit-icon' },
  { name: 'Instagram', url: 'https://www.instagram.com/shubh.now/', icon: 'instagram-icon' },
  { name: 'Pinterest', url: 'https://in.pinterest.com/shubhvibessss/', icon: 'pinterest' },
  { name: 'Tumblr', url: 'https://www.tumblr.com/blog/shubhustuff', icon: 'tumblr-icon' },
  { name: 'Discord', url: 'https://discordapp.com/users/568683246502674434', icon: 'discord-icon' },
]
