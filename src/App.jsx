import {useEffect,useRef,useState} from 'react'
import Scene,{scroll} from './Scene.jsx'
import {S,FILIERES,PHOTOS,TABS} from './data.js'
const WA=t=>`https://wa.me/${S.wa}?text=${encodeURIComponent(t)}`
function Tilt({src,label}){
  const r=useRef()
  const mv=e=>{const b=r.current.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;r.current.style.transform=`perspective(700px) rotateY(${x*16}deg) rotateX(${-y*16}deg) scale(1.04)`}
  return <figure ref={r} className="tl" onPointerMove={mv} onPointerLeave={()=>r.current.style.transform=''}><img src={src} alt={label} loading="lazy"/><figcaption>{label}</figcaption></figure>}
export default function App(){
  const [f,setF]=useState(0),[t,setT]=useState(0),[x,setX]=useState({nom:'',tel:'',fil:FILIERES[0].l[0]})
  useEffect(()=>{const h=()=>{const m=document.documentElement.scrollHeight-innerHeight;scroll.p=m>0?Math.min(1,scrollY/m):0};h();addEventListener('scroll',h,{passive:true});return()=>removeEventListener('scroll',h)},[])
  const send=e=>{e.preventDefault();open(WA(`Bonjour, je souhaite m’inscrire à ${S.name}.\nNom : ${x.nom}\nTéléphone : ${x.tel}\nFormation : ${x.fil}`),'_blank')}
  const total=FILIERES.reduce((a,b)=>a+b.l.length,0),F=FILIERES[f]
  return <>
  <Scene focus={f}/>
  <nav><img src="img/logo.png" alt={S.name}/><div><a href="#filieres">Formations</a><a href="#campus">Campus</a><a href="#numerique">Espace numérique</a><a className="btn" href="#inscription">S’inscrire</a></div></nav>
  <main>
   <section className="sec hero"><h1>Votre avenir,<br/>notre mission.</h1>
    <p className="lead">Des formations pratiques et professionnalisantes à Douala. Faites défiler pour traverser nos cinq filières.</p>
    <div className="cta"><a className="btn" href="#filieres">Découvrir les formations</a><a className="btn g" href={WA('Bonjour, je souhaite des informations sur vos formations.')} target="_blank" rel="noreferrer">Écrire sur WhatsApp</a></div>
    <div className="stats">{[[FILIERES.length,'filières'],[total,'formations'],[S.duree,'de formation'],[S.diplomes,'diplômes']].map(([a,b])=><div className="glass" key={b}><b>{a}</b>{b}</div>)}</div></section>
   <section className="sec" id="filieres"><h2>Choisissez votre porte d’entrée</h2>
    <div className="tabs">{FILIERES.map((a,i)=><button key={a.n} className={i===f?'on':''} style={{'--c':a.c}} onClick={()=>setF(i)}>{a.n}</button>)}</div>
    <div className="glass" style={{'--c':F.c}}><h3>{F.t}</h3><ul className="l">{F.l.map(n=><li key={n}>{n}</li>)}</ul>
    <p className="note">Durée : {S.duree} · Diplômes : {S.diplomes}</p></div></section>
   <section className="sec" id="campus"><h2>La vie au campus</h2><div className="gal">{PHOTOS.map(([g,l])=><Tilt key={g} src={`img/${g}.jpg`} label={l}/>)}</div></section>
   <section className="sec" id="numerique"><h2>Un campus entièrement numérisé</h2>
    <div className="demo"><div className="glass"><div className="tabs">{TABS.map((a,i)=><button key={a[0]} className={i===t?'on':''} onClick={()=>setT(i)}>{a[0]}</button>)}</div>
     {TABS[t][1].map(r=><div className="row" key={r}><span>{r}</span><span aria-hidden="true">✓</span></div>)}</div>
     <div className="glass big"><p>Élèves, formateurs, administration et caisse travaillent sur la même plateforme : tout est centralisé, rien ne se perd.</p><a className="btn" href={WA('Bonjour, je souhaite voir l’espace numérique de l’institut.')} target="_blank" rel="noreferrer">Demander une présentation</a></div></div></section>
   <section className="sec" id="inscription"><h2>Réservez votre place</h2>
    <div className="demo"><form className="glass" onSubmit={send}><input required placeholder="Nom complet" value={x.nom} onChange={e=>setX({...x,nom:e.target.value})}/><input required type="tel" placeholder="Téléphone" value={x.tel} onChange={e=>setX({...x,tel:e.target.value})}/>
     <select value={x.fil} onChange={e=>setX({...x,fil:e.target.value})}>{FILIERES.map(a=><optgroup key={a.n} label={a.n}>{a.l.map(n=><option key={n}>{n}</option>)}</optgroup>)}</select>
     <button className="btn">Envoyer ma demande sur WhatsApp</button></form>
     <div className="glass"><p><b>{S.name}</b><br/>{S.sub}</p><p>{S.addr}</p><p><a href={`tel:+237${S.tel[0].replace(/ /g,'')}`}>{S.tel[0]}</a> · <a href={`tel:+237${S.tel[1].replace(/ /g,'')}`}>{S.tel[1]}</a></p><p><a href={`mailto:${S.mail}`}>{S.mail}</a></p><p>{S.web}</p></div></div></section>
  </main>
  <footer>© {new Date().getFullYear()} {S.name} — Douala, Cameroun</footer></>}
