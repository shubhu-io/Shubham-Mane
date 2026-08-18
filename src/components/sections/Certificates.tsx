import { motion } from 'framer-motion'
import type { Certificate } from '../../types/portfolio'

const certificates: Certificate[] = [
  {
    id: '1',
    title: 'OCI 2025 Certified Foundations Associate',
    issuer: 'Oracle Cloud Infrastructure',
    date: '2025 · Expires Oct 2027',
    url: 'https://www.credly.com/users/shubh-io',
  },
  {
    id: '2',
    title: 'OCI 2025 Certified AI Foundations Associate',
    issuer: 'Oracle Cloud Infrastructure',
    date: '2025 · Expires Oct 2027',
    url: 'https://www.credly.com/users/shubh-io',
  },
  {
    id: '3',
    title: 'Oracle Data Platform 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    date: '2025 · Expires Oct 2027',
    url: 'https://www.credly.com/users/shubh-io',
  },
  {
    id: '4',
    title: 'Google IT Automation with Python',
    issuer: 'Google',
    date: '',
    url: 'https://www.coursera.org/',
  },
  {
    id: '5',
    title: 'Learning GitHub',
    issuer: 'LinkedIn Learning',
    date: '',
    url: 'https://www.linkedin.com/learning/',
  },
  {
    id: '6',
    title: 'Explore Generative AI with Vertex AI Gemini API',
    issuer: 'Google Cloud',
    date: 'Aug 2025',
    url: 'https://www.linkedin.com/posts/shubham-mane-dev_explore-generative-ai-with-the-vertex-ai-activity-7358728838983405569-0LGE',
  },
  {
    id: '7',
    title: 'Inspect Rich Documents with Gemini Multimodality & Multimodal RAG',
    issuer: 'Google Cloud',
    date: 'Aug 2025',
    url: 'https://www.linkedin.com/posts/shubham-mane-dev_googlecloudlearning-googlecloudskillbadge-activity-7358756053192265729-B8uA',
  },
]

export default function Certificates() {
  return (
    <section id="certificates" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">
            Certifications & <span className="gradient-text">Achievements</span>
          </h2>
          <p className="section-subtitle">Professional certifications I hold</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {certificates.map((cert, idx) => (
            <motion.a
              key={cert.id}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="card-glow text-center group"
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="text-sm sm:text-base font-semibold mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {cert.title}
              </h3>
<p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{cert.issuer}</p>
               <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{cert.date}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
