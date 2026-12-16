import { useEffect, useId, useState } from 'react'

export default function Diagram({ graph }: { graph: string }) {
  const id = 'flow' + useId().replace(/[^a-z0-9]/gi, '')
  const [svg, setSvg] = useState('')
  const [error, setError] = useState(false)
  useEffect(() => {
    let active = true
    setSvg('')
    setError(false)
    import('mermaid').then(async ({ default: mermaid }) => {
      if (!active) return
      mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'dark', flowchart: { htmlLabels: false } })
      const output = await mermaid.render(id, 'flowchart TD\n' + graph)
      if (active) setSvg(output.svg)
    }).catch(() => { if (active) setError(true) })
    return () => { active = false }
  }, [id, graph])
  if (error) return <pre className="whitespace-pre-wrap">Diagram unavailable. Architecture flow{ '\n' }{graph}</pre>
  return svg ? <div className="diagram" role="img" aria-label={graph} dangerouslySetInnerHTML={{ __html: svg }}/> : <p role="status">Loading architecture…</p>
}
