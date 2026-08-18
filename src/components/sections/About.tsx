import { motion } from 'framer-motion'

const highlights = [
  { label: 'Projects Built', value: '15+' },
  { label: 'GitHub Repos', value: '65+' },
  { label: 'Commits This Year', value: '500+' },
  { label: 'Tech Stacks', value: '10+' },
]

export default function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">Get to know me a little better</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              I'm a Full Stack Developer and Cloud/DevOps enthusiast who loves
              building production-ready applications from scratch. I turn complex
              problems into clean, scalable solutions — whether it's a microservices
              architecture on Kubernetes or a full-stack MERN app with CI/CD.
            </p>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              Open to Full Stack, Backend, DevOps, and Cloud Engineering roles.
              Skilled in Infrastructure as Code with Terraform, Linux system
              administration, cloud on AWS, and automation. Strong troubleshooting
              mindset, fast learner, and passionate about the intersection of
              full-stack development, cloud infrastructure, and DevOps practices.
            </p>
            <div className="flex flex-wrap gap-3">
              {['AWS', 'Terraform', 'Docker', 'Kubernetes', 'Linux', 'React', 'Node.js', 'Python'].map(
                (tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
                  >
                    {tech}
                  </span>
                ),
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((item) => (
              <div
                key={item.label}
                className="card-glow text-center p-6"
              >
                <div className="text-3xl font-bold gradient-text mb-1">
                  {item.value}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
