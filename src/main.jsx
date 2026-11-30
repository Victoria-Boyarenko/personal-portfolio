import React,{useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {translations} from './translations';
import {Header,routes,ExpansionContext} from './components/UI';
import {Home,Education,Skills,Hobbies,Plans,Contact} from './pages';
import './styles/main.css';
const pages=[Home,Education,Skills,Hobbies,Plans,Contact];
function readPage(){const p=location.hash.replace(/^#\//,'');return routes.includes(p)?p:'home'}
function readLang(){try{const l=localStorage.getItem('portfolio-language');return Object.hasOwn(translations,l)?l:'ru'}catch{return 'ru'}}
function App(){const expansion=useState({});const [lang,setLang]=useState(readLang);const [page,setPage]=useState(readPage);const main=useRef(null);const t=translations[lang];const index=routes.indexOf(page);const Page=pages[index];useEffect(()=>{const change=()=>{setPage(readPage());window.scrollTo(0,0);main.current?.focus()};window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[]);useEffect(()=>{document.documentElement.lang=lang==='kz'?'kk':lang;try{localStorage.setItem('portfolio-language',lang)}catch{}},[lang]);useEffect(()=>{document.title=`${index===4?t.future:t.nav[index]} | Victoriya Boyarenko`},[t,index]);return <><a className="skip" href="#main" onClick={e=>{e.preventDefault();main.current.focus()}}>{t.skip}</a><Header t={t} lang={lang} setLang={setLang} page={page}/><main id="main" tabIndex={-1} ref={main}><div className="entrance" key={page}><ExpansionContext.Provider value={expansion}><Page t={t} lang={lang}/></ExpansionContext.Provider></div></main><footer>© {new Date().getFullYear()} Victoriya Boyarenko · {t.footer}</footer></>}
createRoot(document.getElementById('root')).render(<App/>);
