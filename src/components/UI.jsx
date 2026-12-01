import React,{useState,useRef,useEffect} from 'react';
import {Home,GraduationCap,Code2,Palette,Compass,Mail,Menu,X,ArrowUpRight} from 'lucide-react';
export const routes=['home','education','skills','hobbies','plans','contact'];
export const icons=[Home,GraduationCap,Code2,Palette,Compass,Mail];
export function Header({t,lang,setLang,page}){const [open,setOpen]=useState(false);useEffect(()=>setOpen(false),[page]);return <header><div className="navwrap"><a className="brand" href="#/home">VB</a><nav aria-label={t.menu} className={open?'nav open':'nav'}>{routes.map((r,i)=><a key={r} href={'#/'+r} aria-current={page===r?'page':undefined} onClick={()=>setOpen(false)}>{t.nav[i]}</a>)}</nav><div className="languages" role="group" aria-label={t.language}>{['kz','ru','en'].map(l=><button key={l} lang={l==='kz'?'kk':l} aria-label={{kz:'Қазақша',ru:'Русский',en:'English'}[l]} aria-pressed={lang===l} onClick={()=>setLang(l)}>{l.toUpperCase()}</button>)}</div><button className="hamburger" aria-label={t.menu} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X aria-hidden="true"/>:<Menu aria-hidden="true"/>}</button></div></header>}
export function PageTitle({title}){return <div className="pageheading"><h1>{title}</h1></div>}
export function External({href,children}){return <a className="external" href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight aria-hidden="true" size={16}/></a>}
export function Gallery({items,lang,t}){const [selected,setSelected]=useState(null);const dialog=useRef(null);const trigger=useRef(null);useEffect(()=>{if(selected)dialog.current?.showModal()},[selected]);if(!items.length)return null;return <><h2>{t.gallery}</h2><div className="grid">{items.map((item,i)=><button className="gallerybutton" key={i} onClick={e=>{trigger.current=e.currentTarget;setSelected(item)}}><img loading="lazy" src={item.src} alt={item.alt[lang]}/></button>)}</div><dialog ref={dialog} onClose={()=>{setSelected(null);trigger.current?.focus()}}>{selected&&<><button onClick={()=>dialog.current.close()} aria-label={t.close}><X aria-hidden="true"/></button><img src={selected.src} alt={selected.alt[lang]}/></>}</dialog></>}

// Native button semantics; inert prevents focus inside collapsed content.
export const ExpansionContext=React.createContext(null);
export function ExpandCard({title,children,contentId,className='',footer,headingLevel=3,accessibleTitle}){
 const [states,setStates]=React.useContext(ExpansionContext); const open=!!states[contentId]; const setOpen=()=>setStates(v=>({...v,[contentId]:!v[contentId]}));
 const id=React.useId(); const Heading=`h${headingLevel}`;
 return <section className={'card expandcard '+className}>
  <Heading className="expandheading"><button type="button" aria-label={accessibleTitle} aria-expanded={open} aria-controls={id} onClick={setOpen}>{title}<span className="chevron" aria-hidden="true">⌄</span></button></Heading>
  <div id={id} className={'expandbody '+(open?'expanded':'')} inert={!open} aria-hidden={!open}><div className="expandinner">{children}</div></div>
  {footer}
 </section>
}
