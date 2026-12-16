import { motion } from 'framer-motion'
import type { Experience as ExperienceType } from '../../types/portfolio'

const experiences: ExperienceType[] = [
  {
    id: '1',
    company: 'NDVTechsys',
    role: 'AI/ML Intern',
    period: 'Jan 2025',
    description:
      'Supported data preprocessing and model evaluation for machine learning workflows, helping validate reproducibility across experiment runs. Tracked project tasks and maintained technical documentation across the SDLC, and collaborated with engineering and product stakeholders to translate business needs into technical tasks.',
    techStack: ['Python', 'Machine Learning', 'Data Preprocessing', 'Documentation', 'SDLC'],
  },
  {
    id: '2',
    company: 'Self-Driven Practice',
    role: 'IT Infrastructure Practice',
    period: '',
    description:
      'Configured Windows Server with Active Directory, DNS, and DHCP in VMware/VirtualBox labs, automating admin tasks with PowerShell. Practiced subnetting, routing, and VLAN segmentation directly mapped to AWS VPC and security group design.',
    techStack: ['Windows Server', 'Active Directory', 'DNS', 'DHCP', 'PowerShell', 'VMware'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <div className="grid gap-4 mt-7 md:grid-cols-2">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="card-glow"
              >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-semibold">{exp.role}</h3>
                      <p className="gradient-text text-sm font-medium">
                        {exp.company}
                      </p>
                    </div>
                    {exp.period && <span className="about-tag">{exp.period}</span>}
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-base mb-3">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="about-tag"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  )
}
