import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { postMap } from '../data/posts'

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? postMap[slug] : null

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            The blog post you're looking for doesn't exist.
          </p>
          <Link to="/blog" className="btn-primary">
            Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-20 px-4"
    >
      <article className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 mb-6 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </Link>

          <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readingTime} min read</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>

          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-xs rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="prose prose-gray dark:prose-invert max-w-none"
        >
          {(() => {
            const lines: React.ReactNode[] = []
            let inCodeBlock = false
            let codeLines: string[] = []

            post.content.split('\n').forEach((line, idx) => {
              if (line.startsWith('```')) {
                if (inCodeBlock) {
                  lines.push(
                    <pre
                      key={`code-${idx}`}
                      className="bg-gray-100 dark:bg-[#21262d] rounded-lg p-4 overflow-x-auto scrollbar-hide text-sm font-mono mb-4"
                    >
                      <code>{codeLines.join('\n')}</code>
                    </pre>,
                  )
                  codeLines = []
                  inCodeBlock = false
                } else {
                  inCodeBlock = true
                }
                return
              }

              if (inCodeBlock) {
                codeLines.push(line)
                return
              }

              if (line.startsWith('## ')) {
                lines.push(
                  <h2 key={idx} className="text-xl font-semibold mt-8 mb-3 text-gray-900 dark:text-gray-100">
                    {line.replace('## ', '')}
                  </h2>,
                )
                return
              }

              if (line.trim() === '') {
                lines.push(<br key={idx} />)
                return
              }

              const withCode = line.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 bg-gray-100 dark:bg-[#21262d] rounded text-sm font-mono">$1</code>')
              if (withCode !== line) {
                lines.push(
                  <p
                    key={idx}
                    className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4"
                    dangerouslySetInnerHTML={{ __html: withCode }}
                  />,
                )
              } else {
                lines.push(
                  <p key={idx} className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                    {line}
                  </p>,
                )
              }
            })

            if (codeLines.length > 0) {
              lines.push(
                <pre
                  key="code-trailing"
                  className="bg-gray-100 dark:bg-[#21262d] rounded-lg p-4 overflow-x-auto scrollbar-hide text-sm font-mono mb-4"
                >
                  <code>{codeLines.join('\n')}</code>
                </pre>,
              )
            }

            return lines
          })()}
        </motion.div>
      </article>
    </motion.div>
  )
}