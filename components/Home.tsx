import Link from 'next/link';
import {ArrowRight,ExternalLink} from 'lucide-react';
import {projects,skills,profile} from './data';
import {Header,Footer,ContactLinks,ContactComposer} from './Common';

export default function Home(){
  const technical=skills.filter(s=>s.type==='Technical');
  const soft=skills.filter(s=>s.type==='Soft');

  return (
    <>
      <Header/>
      <main className="shell">
        <section className="intro">
          <h1>Dipak Rathod</h1>
          <p className="intro-role">B.Tech AI & Data Science (2023–2027) · MIT · Pune, Maharashtra</p>
          <p className="intro-bio">
            Final-year undergraduate and former AI/ML Engineering Intern at IIT Kharagpur. I work on machine learning, multi-agent reinforcement learning, generative AI, computer vision, and backend engineering.
          </p>
          <ContactLinks/>
          <div className="facts">
            <span><strong>CGPA:</strong> 9.35 / 10</span>
            <span><strong>Internship:</strong> IIT Kharagpur</span>
            <span><strong>NPTEL:</strong> Top 2% · 1 Gold, 3 Silver</span>
            <span><strong>Honors:</strong> Generative AI</span>
          </div>
        </section>

        <section id="work" className="section">
          <h2 className="section-title">Projects</h2>
          <div className="project-list">
            {projects.map(p=>(
              <article className="project-row" key={p.slug}>
                <div className="project-top">
                  <h3><Link href={'/projects/'+p.slug+'/'}>{p.name}</Link></h3>
                  <span className="project-meta">{p.status}</span>
                </div>
                <p>{p.description}</p>
                <div className="tag-row">
                  {p.skills.map(s=><span className="tag" key={s}>{s}</span>)}
                </div>
                <div className="project-links">
                  <Link className="text-link" href={'/projects/'+p.slug+'/'}>Case study <ArrowRight size={14}/></Link>
                  {p.github&&(
                    <a className="text-link" href={p.github} target="_blank" rel="noopener noreferrer">
                      GitHub <ExternalLink size={13}/>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <h2 className="section-title">Experience & Education</h2>
          <div className="entry-list">
            <div className="entry">
              <span className="entry-date">Jun – Sep 2026</span>
              <div>
                <h3>AI/ML Engineering Intern — Indian Institute of Technology (IIT) Kharagpur</h3>
                <div className="entry-place">SWAN Lab · Supervised by Prof. Sudip Misra · Selected via NPTEL (top 2%)</div>
                <p>Built CoFedMaze, a distributed training framework where agents train locally across nodes and share model updates selectively instead of centralizing training. Developed the full Python and PyTorch pipeline with Q-Learning and VDN agents in PettingZoo environments.</p>
                <Link className="text-link" href="/projects/cofedmaze/">View CoFedMaze <ArrowRight size={14}/></Link>
              </div>
            </div>
            <div className="entry">
              <span className="entry-date">2023 – 2027</span>
              <div>
                <h3>B.Tech in Artificial Intelligence and Data Science</h3>
                <div className="entry-place">Maharashtra Institute of Technology · Honors: Generative AI</div>
                <p>Current CGPA: 9.35 / 10.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <h2 className="section-title">Certifications & Achievements</h2>
          <ul className="simple-list">
            <li><strong>Machine Learning Specialization</strong> — Stanford (Coursera)</li>
            <li><strong>Data Analytics Certificate</strong> — Google (Coursera)</li>
            <li><strong>Deep Learning</strong> — NVIDIA</li>
            <li><strong>NPTEL Elite + Topper</strong> — top 2% course achievement</li>
            <li><strong>NPTEL Medals</strong> — 1× Gold and 3× Silver Medals</li>
            <li><strong>NPTEL Discipline Star</strong> — sustained discipline coursework</li>
            <li><strong>Prototype Development Challenge</strong> — Winner, MIT Chhatrapati Sambhajinagar</li>
            <li><strong>Academic Excellence</strong> — 9.35 / 10 CGPA</li>
          </ul>
        </section>

        <section id="skills" className="section">
          <h2 className="section-title">Skills</h2>
          <div className="skills-group">
            <h3>Technical</h3>
            <div className="skills-table">
              {technical.map(s=>(
                <div className="skill-row" key={s.name}>
                  <span className="skill-name">{s.name}</span>
                  <span className="skill-detail">{s.detail}</span>
                  {s.evidence.length>0&&(
                    <span className="skill-projects">
                      {s.evidence.map(slug=>{
                        const p=projects.find(item=>item.slug===slug)!;
                        return <Link key={slug} href={'/projects/'+slug+'/'}>{p.name}</Link>;
                      })}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="skills-group">
            <h3>Soft skills</h3>
            <div className="skills-table">
              {soft.map(s=>(
                <div className="skill-row" key={s.name}>
                  <span className="skill-name">{s.name}</span>
                  <span className="skill-detail">{s.detail}</span>
                  {s.evidence.length>0&&(
                    <span className="skill-projects">
                      {s.evidence.map(slug=>{
                        const p=projects.find(item=>item.slug===slug)!;
                        return <Link key={slug} href={'/projects/'+slug+'/'}>{p.name}</Link>;
                      })}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <h2 className="section-title">Contact</h2>
          <p className="contact-intro">
            Open to opportunities in AI/ML, research, data, and software engineering. Reach me at{' '}
            <a className="email-inline" href={'mailto:'+profile.email}>{profile.email}</a>.
          </p>
          <ContactComposer/>
        </section>
      </main>
      <Footer/>
    </>
  );
}
