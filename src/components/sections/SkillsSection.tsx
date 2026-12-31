import { Braces, BarChart3, Database, Layers, PenTool, Wrench } from 'lucide-react'

const skills = [
  [Braces, 'Languages', 'Python, JavaScript, PHP, HTML, CSS'],
  [Layers, 'Web development', 'React, Node.js, Express, Django, FastAPI, Streamlit'],
  [BarChart3, 'Machine learning', 'XGBoost, scikit-learn, pandas, NumPy, Matplotlib'],
  [Database, 'Databases', 'PostgreSQL, MongoDB, SQLite, MySQL'],
  [Wrench, 'Development tools', 'Git, GitHub, VS Code, Vite'],
  [PenTool, 'Digital media', 'Canva, CapCut, poster design, video editing'],
] as const

export function SkillsSection() {
  return <section className="wrap section" id="skills">
    <div className="section-title"><h2>Skills &amp; tools<span>.</span></h2></div>
    <div className="skills-grid">
      {skills.map(([Icon, title, tools]) =>
        <div key={title}><Icon/><h3>{title}</h3><p>{tools}</p></div>
      )}
    </div>
  </section>
}