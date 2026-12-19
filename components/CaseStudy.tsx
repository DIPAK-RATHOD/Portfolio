import Link from 'next/link';
import type {ReactNode} from 'react';
import {Github,Play,ChevronLeft,ChevronRight,ExternalLink} from 'lucide-react';
import {Project,projects} from './data';
import {Header,Footer} from './Common';

export default function CaseStudy({project:p}:{project:Project}){
  const next=projects[(projects.findIndex(x=>x.slug===p.slug)+1)%projects.length];
  const realShots=p.screenshots.filter(shot=>Boolean(shot.src));
  const links:{label:string;sub:string;href:string;icon:ReactNode}[]=[];
  if(p.github)links.push({label:'GitHub repository',sub:'View source code',href:p.github,icon:<Github size={18}/>});
  if(p.demo)links.push({label:'Live demo',sub:'Open live demo',href:p.demo,icon:<Play size={18}/>});

  return (
    <>
      <Header/>
      <main className="shell case">
        <Link className="back-link" href="/#work"><ChevronLeft size={16}/> Back to projects</Link>

        <div className="case-header">
          <span className="project-meta">{p.category} · {p.status}</span>
          <h1>{p.name}</h1>
          <p className="case-tagline">{p.tagline}</p>
          <p className="case-desc">{p.description}</p>
          {links.length>0&&(
            <div className="action-row">
              {links.map((l,i)=>(
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={i===0?'btn primary':'btn'}>
                  {l.icon} {l.label} <ExternalLink size={14}/>
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="case-layout">
          <aside className="case-nav">
            <strong>On this page</strong>
            {p.sections.map((s,i)=><a key={s.title} href={'#story-'+i}>{s.title}</a>)}
            <a href="#architecture">Architecture</a>
            <a href="#skills">Skills</a>
            {realShots.length>0&&<a href="#screenshots">Screenshots</a>}
            {links.length>0&&<a href="#links">Links</a>}
          </aside>

          <article className="case-article">
            {p.sections.map((s,i)=>(
              <section key={s.title} id={'story-'+i}>
                <h2>{s.title}</h2>
                <p>{s.body}</p>
              </section>
            ))}

            <section id="architecture">
              <h2>Architecture</h2>
              <p>{p.architectureNote}</p>
              <div className="architecture">
                {p.architecture.map((stage,i)=>(
                  <div className="arch-step" key={stage}>
                    <span>{stage}</span>
                    {i<p.architecture.length-1&&<ChevronRight size={15} className="arch-arrow"/>}
                  </div>
                ))}
              </div>
            </section>

            <section id="skills">
              <h2>Skills</h2>
              <h3>Technical</h3>
              <div className="tag-row">{p.skills.map(s=><span className="tag" key={s}>{s}</span>)}</div>
              <h3>Soft skills</h3>
              <div className="tag-row">{p.soft.map(s=><span className="tag" key={s}>{s}</span>)}</div>
            </section>

            {realShots.length>0&&(
              <section id="screenshots">
                <h2>Screenshots</h2>
                <div className="screenshot-grid">
                  {realShots.map(shot=>(
                    <figure className="shot-figure" key={shot.label}>
                      <a href={shot.src} target="_blank" rel="noopener noreferrer">
                        <img src={shot.src} alt={shot.alt||shot.label} loading="lazy"/>
                      </a>
                      <figcaption>{shot.label}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {links.length>0&&(
              <section id="links">
                <h2>Links</h2>
                <div className="link-grid">
                  {links.map(l=>(
                    <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="project-link-card">
                      {l.icon}
                      <div><strong>{l.label}</strong><span>{l.sub}</span></div>
                      <ExternalLink size={15} className="ext"/>
                    </a>
                  ))}
                </div>
              </section>
            )}
          </article>
        </div>

        <Link href={'/projects/'+next.slug+'/'} className="next-project">
          <div>
            <span>Next project</span>
            <strong>{next.name}</strong>
          </div>
          <ChevronRight size={22}/>
        </Link>
      </main>
      <Footer/>
    </>
  );
}
