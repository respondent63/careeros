const API = "http://localhost:8000"

export const getJob = async () => {
  const res = await fetch(`${API}/demo-job`)
  return res.json()
}
