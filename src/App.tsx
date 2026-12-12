import { useMemo, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Code2, Gamepad2, Globe2, Menu, Monitor, Sparkles, Ticket, X } from 'lucide-react'
import { DISCORD_TICKET_URL, BRAND_NAME } from './config'

type Locale = 'RO' | 'EN'
type Service = { id:string; image:string; icon:any; titleRO:string; titleEN:string; descRO:string; descEN:string; priceRO:string; priceEN:string; detailRO:string[]; detailEN:string[]; tag?:string }

const services: Service[] = [
  { id:'streamer', image:'/images/streamer-packs.png', icon:Globe2, titleRO:'Streamer Packs', titleEN:'Streamer Packs', descRO:'Pachete de website-uri și pagini pentru streameri și creatori.', descEN:'Website and link-page packs for streamers and creators.', priceRO:'150 RON+', priceEN:'€30+', detailRO:['Design semi-custom pentru brandul tău','Pagini cu link-uri și rețele sociale','Layout responsive','Detaliile pachetului se stabilesc pe Discord'] , detailEN:['Semi-custom design for your brand','Link and social media pages','Responsive layout','Package details are agreed on Discord'] },
  { id:'fivem', image:'/images/fivem-packs.png', icon:Gamepad2, titleRO:'FiveM Packs', titleEN:'FiveM Packs', descRO:'Pachete de website-uri pentru comunități FiveM.', descEN:'Website packs for FiveM communities.', priceRO:'250 RON+', priceEN:'€50+', detailRO:['Design tematic pentru comunitatea ta','Pagini și secțiuni personalizate','Fără conectare la server','Detaliile pachetului se stabilesc pe Discord'], detailEN:['Themed design for your community','Custom pages and sections','No server integration','Package details are agreed on Discord'] },
  { id:'websites', image:'/images/custom-websites.png', icon:Code2, titleRO:'Custom Website Packs', titleEN:'Custom Website Packs', descRO:'Website-uri personalizate pentru idei și proiecte diverse.', descEN:'Custom websites for a wide range of ideas and projects.', priceRO:'200 RON+', priceEN:'€40+', detailRO:['Design și structură personalizate','Funcționalități discutate în funcție de proiect','Interfață responsive','Preț stabilit în funcție de complexitate'], detailEN:['Custom design and structure','Features scoped around your project','Responsive interface','Price based on project complexity'] },
  {
    id:'utility-spoofer',
    image:'/images/utility-spoofer.png',
    icon:Monitor,
    titleRO:'Spoofer & PC / Net Utility',
    titleEN:'Spoofer & PC / Net Utility',
    descRO:'Spoofere gratuite și versiune premium permanentă (10 €), alături de utilitare complete pentru rețea, optimizare, depanare și backup PC.',
    descEN:'Free spoofers plus a permanent premium version (€10), alongside utilities for network, optimization, repair and PC backup.',
    priceRO:'10 €',
    priceEN:'€10',
    detailRO:[
      'Spoofer: opțiuni gratuite și versiune premium cu utilizare permanentă (10 €)',
      'Rețea: Network Reset, IP Diagnostics, Ping & Flood / Net, DNS Configuration (și curățare cache DNS)',
      'PC & Sistem: PC Optimizer, PC Repair (lag și alte probleme), Disk Cleaner, System Information, PC Reset & Recovery, Backup & Restore',
    ],
    detailEN:[
      'Spoofer: free options and permanent premium version (€10)',
      'Network: Network Reset, IP Diagnostics, Ping & Flood / Net, DNS Configuration (and DNS cache flush)',
      'PC & System: PC Optimizer, PC Repair (lag and other issues), Disk Cleaner, System Information, PC Reset & Recovery, Backup & Restore',
    ],
  },
]

type Product = { id:string; nameRO:string; nameEN:string; descriptionRO:string; descriptionEN:string; image:string; status:'available'|'soon'; priceRO?:string; priceEN?:string }
const categoryProducts: Record<string, Product[]> = {
 streamer: [
  { id:'streamer-01', nameRO:'Streamer Pack 01', nameEN:'Streamer Pack 01', descriptionRO:'Website / link page semi-custom pentru streameri.', descriptionEN:'Semi-custom website / link page for streamers.', image:'/images/products/streamer-pack-01.png', status:'available' },
  { id:'streamer-02', nameRO:'Streamer Pack 02', nameEN:'Streamer Pack 02', descriptionRO:'Un nou concept este în pregătire.', descriptionEN:'A new concept is coming soon.', image:'', status:'soon' },
 ],
 fivem: [
  { id:'fivem-01', nameRO:'FiveM Pack 01', nameEN:'FiveM Pack 01', descriptionRO:'Website pentru comunitatea ta FiveM.', descriptionEN:'Website for your FiveM community.', image:'/images/products/fivem-pack-01.png', status:'available' },
  { id:'fivem-02', nameRO:'FiveM Pack 02', nameEN:'FiveM Pack 02', descriptionRO:'Un nou concept este în pregătire.', descriptionEN:'A new concept is coming soon.', image:'', status:'soon' },
 ],
 websites: [
  { id:'website-01', nameRO:'Custom Website 01', nameEN:'Custom Website 01', descriptionRO:'Modele noi în pregătire. Revino în curând.', descriptionEN:'New designs are in preparation. Check back soon.', image:'', status:'soon' },
 ],
 'utility-spoofer': [
  {
   id:'spoofer-utility-suite',
   nameRO:'Novex Spoofer & PC/Net Suite',
   nameEN:'Novex Spoofer & PC/Net Suite',
   descriptionRO:'Include spoofere gratuite și versiunea premium permanentă (10 €), plus: Network Reset, IP Diagnostics, Ping & Flood / Net, DNS Configuration (curățare cache DNS), PC Optimizer (număr limitat de opțiuni momentan), PC Repair (lag și alte dificultăți), Disk Cleaner (HDD/SSD), PC Reset & Recovery, Backup & Restore și System Information.',
   descriptionEN:'Includes free spoofers and permanent premium access (€10), plus: Network Reset, IP Diagnostics, Ping & Flood / Net, DNS Configuration (DNS cache cleanup), PC Optimizer (limited options currently), PC Repair (lag and other issues), Disk Cleaner (HDD/SSD), PC Reset & Recovery, Backup & Restore and System Information.',
   image:'/images/products/utility-spoofer-suite.png',
   status:'available',
   priceRO:'10 € (Permanent)',
   priceEN:'€10 (Permanent)',
  },
 ],
}

const copy = {
 RO:{nav:['Produse','Proces','Despre'],heroEyebrow:'STUDIO DIGITAL • WEB DEVELOPMENT',heroTitleA:'Construim idei.',heroTitleB:'Le transformăm în proiecte.',heroText:'Website-uri, panel-uri și sisteme digitale create cu atenție la detalii. Spune-ne ce ai în minte, iar noi discutăm împreună direcția potrivită.',cta:'Explorează serviciile',ticket:'Deschide un ticket',stat1:'PREȚURI DE LA',stat2:'FĂRĂ PREȚ FIX PENTRU CUSTOM',servicesEyebrow:'NOVEX STORE',servicesTitle:'Alege o categorie',servicesAccent:'descoperă produsele.',servicesText:'Selectează o categorie pentru a vedea produsele disponibile. Fiecare produs are propria imagine și propria pagină de detalii.',from:'ÎNCEPÂND DE LA',details:'Vezi detalii',custom:'OFERTĂ PERSONALIZATĂ',howEyebrow:'CUM LUCRĂM',howTitle:'Simplu. Direct. Transparent.',steps:[['01','Alegi serviciul','Selectează categoria care se potrivește cel mai bine ideii tale.'],['02','Deschizi un ticket','Ne contactezi pe Discord și ne explici ce ai nevoie.'],['03','Primești oferta','Discutăm detaliile, stabilim complexitatea și prețul proiectului.']],noticeTitle:'Prețurile sunt orientative',notice:'Prețurile pot varia în funcție de design, funcționalități și complexitatea proiectului. Proiectele custom sunt evaluate individual.',ticketTitle:'Ai o idee pentru următorul proiect?',ticketText:'Deschide un ticket pe Discord pentru mai multe detalii, întrebări sau o ofertă personalizată.',footer:'Toate drepturile rezervate.',modalTitle:'Ce include serviciul',modalNote:'Lista este orientativă. Cerințele finale se discută în ticket.',close:'Închide'},
 EN:{nav:['Products','Process','About'],heroEyebrow:'DIGITAL STUDIO • WEB DEVELOPMENT',heroTitleA:'We build ideas.',heroTitleB:'We turn them into projects.',heroText:'Websites, panels and digital systems crafted with attention to detail. Tell us what you have in mind and we’ll discuss the right direction.',cta:'Explore services',ticket:'Open a ticket',stat1:'STARTING PRICES',stat2:'CUSTOM PROJECTS QUOTED INDIVIDUALLY',servicesEyebrow:'NOVEX STORE',servicesTitle:'Choose a category',servicesAccent:'explore the products.',servicesText:'Select a category to browse its products. Every product has its own image and details view.',from:'STARTING AT',details:'View details',custom:'CUSTOM QUOTE',howEyebrow:'HOW IT WORKS',howTitle:'Simple. Direct. Transparent.',steps:[['01','Choose a service','Select the category that best matches your idea.'],['02','Open a ticket','Contact us on Discord and explain what you need.'],['03','Get your quote','We discuss the details, project scope and pricing.']],noticeTitle:'Prices are estimates',notice:'Prices may vary depending on design, functionality and project complexity. Custom projects are quoted individually.',ticketTitle:'Have an idea for your next project?',ticketText:'Open a Discord ticket for more information, questions or a custom quote.',footer:'All rights reserved.',modalTitle:'What’s included',modalNote:'This list is indicative. Final requirements are discussed in your ticket.',close:'Close'}
}

export default function App(){
 const [locale,setLocale]=useState<Locale>('RO')
 const [selected,setSelected]=useState<Service|null>(null)
 const [selectedProduct,setSelectedProduct]=useState<Product|null>(null)
 const [page,setPage]=useState<'store'|'process'|'about'>('store')
 const [mobileOpen,setMobileOpen]=useState(false)
 const t=copy[locale]
 const ticketUrl=DISCORD_TICKET_URL
 const ticketConfigured=!ticketUrl.includes('ADD-YOUR-INVITE')
 const openTicket=()=>window.open(ticketUrl,'_blank','noopener,noreferrer')
 const navItems=useMemo(()=>[{label:t.nav[0],page:'store' as const},{label:t.nav[1],page:'process' as const},{label:t.nav[2],page:'about' as const}],[t])
 return <div className="app-shell">
  <div className="glow glow-a"/><div className="glow glow-b"/>
  <header className="header">
   <a className="brand" href="#" onClick={()=>setPage('store')} aria-label="Novex Projects"><span className="brand-fallback"><img src="/favicon.png" alt="NOVEX" style={{width:"100%",height:"100%",objectFit:"contain",display:"block"}} /></span><span>NOVEX <b>PROJECTS</b></span></a>
   <nav className={mobileOpen?'nav nav-open':'nav'}>{navItems.map(n=><button className={page===n.page?'active':''} key={n.page} onClick={()=>{setPage(n.page);setSelected(null);setSelectedProduct(null);setMobileOpen(false)}}>{n.label}</button>)}</nav>
   <div className="header-actions"><div className="language"><button className={locale==='RO'?'chosen':''} onClick={()=>setLocale('RO')}>RO</button><span>/</span><button className={locale==='EN'?'chosen':''} onClick={()=>setLocale('EN')}>EN</button></div><button className="header-ticket" onClick={openTicket}><Ticket size={15}/>{t.ticket}</button></div>
   <button className="mobile-menu" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen?<X/>:<Menu/>}</button>
  </header>
  <main className="page-main">
   {page==='store'&&<section className="section services store-page" id="services">
    <div className="section-top"><div><div className="eyebrow">{t.servicesEyebrow}</div><h2>{t.servicesTitle}<br/><span>{t.servicesAccent}</span></h2></div><p>{t.servicesText}</p></div>
    <div className="service-grid category-grid">{services.map((s,i)=>{const Icon=s.icon;return <button className="service-card category-card" key={s.id} onClick={()=>setSelected(s)}><div className="category-art"><img src={s.image} alt={locale==='RO'?s.titleRO:s.titleEN} onError={e=>{e.currentTarget.style.display='none'}}/><div className="category-art-fallback"><Icon size={42}/><span>{({streamer:'STREAMER',fivem:'FIVEM',websites:'WEBSITES','utility-spoofer':'SPOOFER & PC'} as Record<string,string>)[s.id]}</span></div><span className="category-index">CATEGORY / 0{i+1}</span></div><div className="category-info"><div><h3>{locale==='RO'?s.titleRO:s.titleEN}</h3><p>{locale==='RO'?s.descRO:s.descEN}</p></div><div className="card-bottom"><div><small>{t.from}</small><strong>{locale==='RO'?s.priceRO:s.priceEN}</strong><span className="category-product-count">{(categoryProducts[s.id]||[]).length} {locale==='RO'?'produse':'products'}</span></div><span className="details-button">{t.details}<ArrowUpRight size={16}/></span></div></div></button>})}</div>
    <div className="price-note"><div className="note-icon">i</div><div><b>{t.noticeTitle}</b><p>{t.notice}</p></div></div>
   </section>}
   {page==='process'&&<section className="standalone-page"><div className="eyebrow">{t.howEyebrow}</div><h1>{t.howTitle}</h1><p className="page-intro">{locale==='RO'?'Un proces simplu, de la prima discuție până la livrarea proiectului.':'A straightforward process, from the first conversation to project delivery.'}</p><div className="steps">{t.steps.map(([num,title,desc])=><div className="step" key={num}><span>{num}</span><h3>{title}</h3><p>{desc}</p></div>)}</div><div className="process-callout"><b>{locale==='RO'?'Ai deja o idee?':'Already have an idea?'}</b><p>{locale==='RO'?'Deschide un ticket și discutăm cerințele proiectului.':'Open a ticket and let’s discuss your project requirements.'}</p><button className="button-primary" onClick={openTicket}><Ticket size={15}/>{t.ticket}<ArrowUpRight size={15}/></button></div></section>}
   {page==='about'&&<section className="standalone-page about-page"><div className="eyebrow">NOVEX PROJECTS</div><h1>{locale==='RO'?'Despre noi':'About us'}</h1><p className="page-intro">{locale==='RO'?'Novex Projects creează website-uri, panel-uri și soluții digitale adaptate ideilor și obiectivelor fiecărui client. Punem accent pe design atent, structură clară și comunicare directă.':'Novex Projects creates websites, panels and digital solutions shaped around each client’s ideas and goals. We focus on thoughtful design, clear structure and direct communication.'}</p><div className="about-highlights"><div><Code2/><b>{locale==='RO'?'Design modern':'Modern design'}</b><p>{locale==='RO'?'Interfețe curate, actuale și responsive.':'Clean, modern and responsive interfaces.'}</p></div><div><Sparkles/><b>{locale==='RO'?'Soluții personalizate':'Tailored solutions'}</b><p>{locale==='RO'?'Fiecare proiect este adaptat cerințelor sale.':'Every project is tailored to its requirements.'}</p></div><div><Ticket/><b>{locale==='RO'?'Comunicare directă':'Direct communication'}</b><p>{locale==='RO'?'Detaliile și plata se discută prin ticket pe Discord.':'Project details and payment are discussed through a Discord ticket.'}</p></div></div><button className="button-primary" onClick={openTicket}>{t.ticket}<ArrowUpRight size={16}/></button></section>}
  </main>
  <footer className="footer"><a className="brand" href="#"><span className="brand-fallback"><img src="/favicon.png" alt="NOVEX" style={{width:"100%",height:"100%",objectFit:"contain",display:"block"}} /></span><span>NOVEX <b>PROJECTS</b></span></a><span>© {new Date().getFullYear()} {BRAND_NAME}. {t.footer}</span><a href={ticketConfigured?ticketUrl:'#about'} target={ticketConfigured?'_blank':undefined} rel="noreferrer">DISCORD <ArrowUpRight size={13}/></a></footer>
  {selected&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><div className="catalog-modal" role="dialog" aria-modal="true"><div className="catalog-modal-head"><div><div className="eyebrow">{locale==='RO'?'CATEGORIE':'CATEGORY'}</div><h2>{locale==='RO'?selected.titleRO:selected.titleEN}</h2></div><button className="icon-close" onClick={()=>setSelected(null)} aria-label="Close"><X/></button></div><div className="product-grid">{(categoryProducts[selected.id]||[]).map((product,index)=>product.status==='soon'?<div className="product-card product-card-soon" key={product.id}><div className="product-image"><div className="product-image-fallback soon-art"><span>02</span><small>NOVEX PROJECTS</small><b>COMING SOON</b></div></div><div className="product-card-meta"><span>{locale==='RO'?'ÎN PREGĂTIRE':'IN THE WORKS'}</span><span className="stock-pill soon-pill">Soon</span></div><div className="product-card-bottom"><b>{locale==='RO'?product.nameRO:product.nameEN}</b><span className="soon-lock"><X size={15}/></span></div></div>:<button className="product-card" key={product.id} onClick={()=>setSelectedProduct(product)}><div className="product-image"><img src={product.image} alt={locale==='RO'?product.nameRO:product.nameEN} onError={e=>{e.currentTarget.style.display='none'}}/><div className="product-image-fallback"><span>{String(index+1).padStart(2,'0')}</span><small>NOVEX PROJECTS</small></div></div><div className="product-card-meta"><span>{(locale==='RO'?product.priceRO:product.priceEN)||(locale==='RO'?'PREȚ LA CERERE':'PRICE ON REQUEST')}</span><span className="stock-pill">{locale==='RO'?'Disponibil':'Available'}</span></div><div className="product-card-bottom"><b>{locale==='RO'?product.nameRO:product.nameEN}</b><span className="product-arrow"><ArrowUpRight size={16}/></span></div></button>)}</div><div className="catalog-modal-foot"><span>{locale==='RO'?'Prețurile și plata se discută în ticket pe Discord.':'Pricing and payment are discussed in a Discord ticket.'}</span><button className="button-primary" onClick={openTicket}><Ticket size={14}/>{t.ticket}<ArrowUpRight size={14}/></button></div></div></div>}
  {selectedProduct&&<div className="modal-backdrop product-detail-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setSelectedProduct(null)}}><div className="product-detail-modal" role="dialog" aria-modal="true"><button className="icon-close detail-close" onClick={()=>setSelectedProduct(null)} aria-label="Close"><X/></button><div className="detail-image"><img src={selectedProduct.image} alt={locale==='RO'?selectedProduct.nameRO:selectedProduct.nameEN} onError={e=>{e.currentTarget.style.display='none'}}/><div className="product-image-fallback"><span>N</span><small>NOVEX PROJECTS</small></div></div><div className="detail-copy"><div className="eyebrow">NOVEX PRODUCT</div><h2>{locale==='RO'?selectedProduct.nameRO:selectedProduct.nameEN}</h2><p>{locale==='RO'?selectedProduct.descriptionRO:selectedProduct.descriptionEN}</p><div className="detail-price">{(locale==='RO'?selectedProduct.priceRO:selectedProduct.priceEN)?<>{locale==='RO'?'PREȚ':'PRICE'}<b>{locale==='RO'?selectedProduct.priceRO:selectedProduct.priceEN}</b></>:<>{locale==='RO'?'PREȚ LA CERERE':'PRICE ON REQUEST'}<b>{locale==='RO'?'Cere o ofertă':'Request a quote'}</b></>}</div><p className="detail-note">{locale==='RO'?'Pentru detalii complete, disponibilitate și plată, deschide un ticket pe Discord.':'For full details, availability and payment information, open a Discord ticket.'}</p><button className="button-primary" onClick={openTicket}><Ticket size={15}/>{t.ticket}<ArrowUpRight size={15}/></button></div></div></div>}
 </div>
}