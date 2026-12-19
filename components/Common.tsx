'use client';
import {useEffect,useState,type FormEvent} from 'react';
import Link from 'next/link';
import {Sun,Moon,Menu,X,Download,Mail,Github,Linkedin,Copy,Check,Send,ExternalLink} from 'lucide-react';
import {profile} from './data';

export function Header(){
  const [dark,setDark]=useState(false);
  const [open,setOpen]=useState(false);

  useEffect(()=>{
    const d=localStorage.getItem('dipak-theme')==='dark';
    setDark(d);
    document.documentElement.dataset.theme=d?'dark':'light';
  },[]);

  function toggle(){
    const d=!dark;
    setDark(d);
    document.documentElement.dataset.theme=d?'dark':'light';
    localStorage.setItem('dipak-theme',d?'dark':'light');
  }

  return (
    <header className="header">
      <div className="shell nav">
        <Link className="brand" href="/">Dipak Rathod</Link>
        <nav className={open?'navlinks open':'navlinks'} aria-label="Main navigation">
          {[['Projects','work'],['Experience','experience'],['Skills','skills'],['Contact','contact']].map(([label,id])=>(
            <Link key={id} href={'/#'+id} onClick={()=>setOpen(false)}>{label}</Link>
          ))}
        </nav>
        <div className="nav-actions">
          <button type="button" className="icon-btn" onClick={toggle} aria-label={dark?'Switch to light theme':'Switch to dark theme'}>
            {dark?<Sun size={16}/>:<Moon size={16}/>}
          </button>
          <button type="button" className="icon-btn mobile-menu" aria-label={open?'Close navigation':'Open navigation'} onClick={()=>setOpen(!open)}>
            {open?<X size={18}/>:<Menu size={18}/>}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer(){
  return (
    <footer className="shell footer">
      <span>© 2026 Dipak Rathod</span>
      <div className="footer-links">
        <a href={'mailto:'+profile.email}>Email</a>
        {profile.github&&<a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
        {profile.linkedin&&<a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
        <a href={profile.resume} download>Resume</a>
      </div>
    </footer>
  );
}

export function ContactLinks(){
  const [copied,setCopied]=useState(false);

  async function copyEmail(){
    try{
      await navigator.clipboard.writeText(profile.email);
    }catch{
      const ta=document.createElement('textarea');
      ta.value=profile.email;
      ta.setAttribute('readonly','');
      ta.style.position='fixed';
      ta.style.opacity='0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(()=>setCopied(false),2000);
  }

  return (
    <div className="action-row">
      <a href={'mailto:'+profile.email} className="btn primary"><Mail size={15}/> Email me</a>
      <button type="button" onClick={copyEmail} className="btn" aria-live="polite">
        {copied?<Check size={15}/>:<Copy size={15}/>} {copied?'Copied':'Copy email'}
      </button>
      <a className="btn" href={profile.resume} download><Download size={15}/> Resume</a>
      {profile.github&&<a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn"><Github size={15}/> GitHub</a>}
      {profile.linkedin&&<a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn"><Linkedin size={15}/> LinkedIn</a>}
    </div>
  );
}

export function ContactComposer(){
  const [name,setName]=useState('');
  const [senderEmail,setSenderEmail]=useState('');
  const [subject,setSubject]=useState('');
  const [message,setMessage]=useState('');

  const cleanSubject=subject.trim()||'Hello Dipak';
  const bodyParts:string[]=[];
  if(message.trim())bodyParts.push(message.trim());
  const sig:string[]=[];
  if(name.trim())sig.push(name.trim());
  if(senderEmail.trim())sig.push(senderEmail.trim());
  if(sig.length)bodyParts.push('— '+sig.join(' | '));
  const cleanBody=bodyParts.join('\n\n');

  const mailtoHref='mailto:'+profile.email+'?subject='+encodeURIComponent(cleanSubject)+(cleanBody?'&body='+encodeURIComponent(cleanBody):'');
  const gmailHref='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(profile.email)+'&su='+encodeURIComponent(cleanSubject)+(cleanBody?'&body='+encodeURIComponent(cleanBody):'');

  function handleSubmit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    window.location.href=mailtoHref;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} aria-label="Compose email to Dipak Rathod">
      <div className="contact-form-head">
        <h3>Send a message</h3>
        <p>Write a message below to open it pre-filled in your email app or Gmail.</p>
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" type="text" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)}/>
        </div>
        <div className="field">
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" type="email" placeholder="you@example.com" value={senderEmail} onChange={e=>setSenderEmail(e.target.value)}/>
        </div>
      </div>
      <div className="field">
        <label htmlFor="contact-subject">Subject</label>
        <input id="contact-subject" type="text" placeholder="Opportunity, collaboration, or question" value={subject} onChange={e=>setSubject(e.target.value)}/>
      </div>
      <div className="field">
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" rows={4} placeholder="Hi Dipak..." value={message} onChange={e=>setMessage(e.target.value)}/>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn primary"><Send size={15}/> Send via mail app</button>
        <a href={gmailHref} target="_blank" rel="noopener noreferrer" className="btn"><Mail size={15}/> Open in Gmail <ExternalLink size={14}/></a>
      </div>
      <p className="contact-note">Recipient: {profile.email}</p>
    </form>
  );
}
