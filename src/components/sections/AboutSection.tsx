import { GraduationCap, MapPin, Plus } from 'lucide-react'

export function AboutSection() {
  return <section className="wrap section about" id="about">
    <div>
      <h2>About me<span>.</span></h2>
      <p className="location"><MapPin size={17}/> Nadiad, Gujarat, India</p>
    </div>
    <div className="story">
      <p>I started with a degree in mathematics. Now I’m studying IT at CHARUSAT and building software that makes numbers easier to understand.</p>
      <p>In PropValue, that means showing how a change in floor area affects a simulated home price. In FinFlow, it means turning a list of transactions into a picture of where the money goes.</p>
      <p>I also design posters and edit short videos. EverAura Creations brings my interests together in a storefront for handmade gifts and digital design.</p>
      <div className="degree"><GraduationCap/><div><strong>MSc in Information Technology</strong><small>CMPICA, CHARUSAT</small></div><small>2025 – 2027</small></div>
      <div className="degree"><GraduationCap/><div><strong>BSc in Mathematics</strong><small>J&amp;J College of Science</small></div><small>2022 – 2025</small></div>
      <details>
        <summary>Certifications <Plus size={19}/></summary>
        <ul>
          <li>Data Science &amp; Python · J&amp;J College of Science</li>
          <li>Prompt Engineering for ChatGPT · Coursera</li>
          <li>Building Database Applications in PHP · Coursera</li>
          <li>CapCut Mastery · Udemy</li>
        </ul>
      </details>
    </div>
  </section>
}