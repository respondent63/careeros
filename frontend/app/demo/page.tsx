"use client"

import { useEffect, useState } from "react"

export default function Demo() {
  const [job, setJob] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [rewrite, setRewrite] = useState(null)

  useEffect(() => {
    fetch("http://localhost:8000/demo-job").then(r => r.json()).then(setJob)
    fetch("http://localhost:8000/analysis").then(r => r.json()).then(setAnalysis)
  }, [])

  const generate = async () => {
    const r = await fetch("http://localhost:8000/rewrite")
    const data = await r.json()
    setRewrite(data.text)
  }

  if (!job || !analysis) return <p>Loading...</p>

  return (
    <div style={{ padding: 20 }}>
      <h1>{job.title}</h1>
      <p>{job.company} • {job.location}</p>

      <h2>Match Score: {Math.round(analysis.score * 100)}%</h2>

      <p>Matched: {analysis.matched.join(", ")}</p>
      <p>Missing: {analysis.missing.join(", ")}</p>

      <button onClick={generate}>
        Generate Resume
      </button>

      {rewrite && <pre>{rewrite}</pre>}
    </div>
  )
}
