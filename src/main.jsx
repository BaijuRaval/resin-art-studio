import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Instagram, MessageCircle, Sparkles, Clock3, MoveUpRight } from 'lucide-react';
import './styles.css';

gsap.registerPlugin(ScrollTrigger);

const waNumber = ''; // Add the studio WhatsApp number with country code, digits only.
const whatsapp = (message) => `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
const art = {
  hero: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=2000&q=90',
  ocean: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1100&q=88',
  floral: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1100&q=88',
  abstract: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1100&q=88',
  studio: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1600&q=88',
  detail: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=1100&q=88'
};
const workshops = [
  { id:'01', title:'Ocean memories', type:'OCEAN ART', duration:'2.5 HOURS', price:'₹1,499', desc:'Build dreamy ocean waves with translucent layers, soft foam and flowing pigments.', image:art.ocean },
  { id:'02', title:'Botanical keepsake', type:'FLORAL RESIN', duration:'3 HOURS', price:'₹1,899', desc:'Preserve delicate botanicals in glass-like resin and create a piece to treasure.', image:art.floral },
  { id:'03', title:'Abstract state', type:'ABSTRACT POUR', duration:'2 HOURS', price:'₹1,299', desc:'Experiment with colour, movement and unexpected combinations. No rules, just play.', image:art.abstract }
];
const faqs = [
  ['Do I need experience?', 'Not at all. Every session is beginner-friendly, and our instructor guides you through each step.'],
  ['Can I take my artwork home?', 'Yes. Resin needs curing time, so we will explain the collection or delivery process for your project.'],
  ['Can I book for a group?', 'Absolutely. Friends, birthdays, team days and private gatherings are welcome. Message us to plan your session.'],
  ['What is included?', 'Your materials, tools, workspace and hands-on guidance are included. Just bring your curiosity.']
];

function App() {
  const root = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [chosen, setChosen] = useState(workshops[0].title);
  const [lightbox, setLightbox] = useState(null);
  const [sent, setSent] = useState(false);
  const [cursor, setCursor] = useState({x:0,y:0,visible:false});

  useEffect(() => {
    const lenis = new Lenis({ smoothWheel:true, lerp:0.085 });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      gsap.from('.hero-copy > *', { y:34, opacity:0, duration:1, stagger:.12, ease:'power3.out', delay:.15 });
      gsap.to('.hero-art img', { yPercent:13, scale:1.08, ease:'none', scrollTrigger:{ trigger:'.hero', start:'top top', end:'bottom top', scrub:1 } });
      gsap.utils.toArray('.reveal').forEach((el) => gsap.fromTo(el,{y:42,opacity:0},{y:0,opacity:1,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 86%',once:true}}));
      gsap.utils.toArray('.art-card').forEach((el,i) => gsap.from(el,{y:55,opacity:0,duration:.8,delay:i*.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
      gsap.to('.marquee-track',{xPercent:-25,ease:'none',scrollTrigger:{trigger:'.marquee',start:'top bottom',end:'bottom top',scrub:1}});
    }, root);
    return () => { ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  useEffect(() => {
    const move = (e) => setCursor({x:e.clientX,y:e.clientY,visible:true});
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);

  const go = (id) => { document.getElementById(id)?.scrollIntoView({behavior:'smooth'}); setMenuOpen(false); };
  const sendEnquiry = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const msg = `Hi Resinverse! I'd like to enquire about ${chosen}. Name: ${data.get('name')}. Phone: ${data.get('phone')}. Note: ${data.get('note') || 'No extra note'}`;
    window.open(whatsapp(msg), '_blank', 'noopener,noreferrer');
  };

  return <div className="site" ref={root}>
    <div className="cursor-glow" style={{transform:`translate3d(${cursor.x-180}px,${cursor.y-180}px,0)`,opacity:cursor.visible?1:0}} />
    <div className="topline"><span>RESINVERSE STUDIO</span><span>ART IN EVERY LAYER · EST. FOR THE CURIOUS</span><span>INDIA ↗</span></div>
    <header className="header">
      <a className="logo" href="#home" onClick={e=>{e.preventDefault();go('home')}}><span className="logo-symbol">R<span>✳</span></span><span>RESINVERSE<small>ART STUDIO</small></span></a>
      <nav className={menuOpen?'nav-items open':'nav-items'}><a onClick={()=>go('workshops')}>Experiences</a><a onClick={()=>go('story')}>Our world</a><a onClick={()=>go('gallery')}>Gallery</a><a onClick={()=>go('faq')}>FAQs</a><button className="nav-book" onClick={()=>go('book')}>Book a session <ArrowUpRight size={15}/></button></nav>
      <button className="mobile-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <main id="home">
      <section className="hero">
        <div className="hero-art"><img src={art.hero} alt="Expressive abstract artwork in rich colour"/></div>
        <div className="hero-shade"/>
        <div className="hero-copy">
          <div className="eyebrow"><span/> A STUDIO FOR THE CURIOUS</div>
          <h1>Make room<br/>for <i>beautiful</i><br/>things<span className="period">.</span></h1>
          <p>Get lost in colour. Find your flow. Leave with something only you could have made.</p>
          <div className="hero-ctas"><button className="button cream" onClick={()=>go('workshops')}>Explore experiences <ArrowUpRight size={17}/></button><button className="underlink" onClick={()=>go('story')}>Discover the studio <ArrowDown size={15}/></button></div>
        </div>
        <div className="hero-index"><span>01</span><i/> A LITTLE MORE YOU, IN EVERY LAYER</div>
        <div className="hero-vertical">POUR · PLAY · KEEP</div>
        <div className="hero-ring"><span>CREATE YOUR OWN MAGIC</span></div>
      </section>

      <section className="intro section" id="story">
        <div className="section-label reveal"><span>01 / THE FEELING</span><i/></div>
        <div className="intro-layout">
          <h2 className="display reveal">Not here to<br/>be perfect. <em>Here<br/>to make.</em></h2>
          <div className="intro-text reveal"><span className="asterisk">✳</span><p>Creativity isn't a talent you either have or don't. It's a little curiosity, a little courage, and permission to play.</p><p>At Resinverse, we turn liquid colour into lasting keepsakes. Come as you are. Leave with a story in your hands.</p><button className="inline-link" onClick={()=>go('book')}>Come make something <ArrowUpRight size={16}/></button></div>
        </div>
        <div className="principles"><div><b>01</b><span>HANDS-ON<br/>ALWAYS</span></div><div><b>02</b><span>NO EXPERIENCE<br/>NEEDED</span></div><div><b>03</b><span>ONE-OF-ONE<br/>CREATIONS</span></div><div className="principle-note">Good things<br/><em>take layers.</em></div></div>
      </section>

      <section className="experiences section" id="workshops">
        <div className="section-label"><span>02 / PICK YOUR POUR</span><i/></div>
        <div className="section-heading"><h2 className="display reveal">Find your<br/><em>kind of flow.</em></h2><p className="reveal">A few ways to get wonderfully lost in making. Pick the one that pulls you in.</p></div>
        <div className="cards">{workshops.map((w,i)=><motion.article className="art-card" key={w.id} whileHover={{y:-9}} transition={{type:'spring',stiffness:220,damping:20}}>
          <button className="card-image" onClick={()=>{setChosen(w.title);go('book')}} aria-label={'Enquire about '+w.title}><img src={w.image} alt={w.title}/><span className="card-count">{w.id} / 03</span><span className="card-arrow"><ArrowUpRight/></span></button>
          <div className="card-body"><div className="card-meta"><span>{w.type}</span><span><Clock3 size={12}/> {w.duration}</span></div><h3>{w.title}</h3><p>{w.desc}</p><div className="card-bottom"><strong>{w.price}<small> / person</small></strong><button onClick={()=>{setChosen(w.title);go('book')}}>Explore <ArrowUpRight size={14}/></button></div></div>
        </motion.article>)}</div>
        <div className="included"><Sparkles size={16}/> Materials, tools and guidance are part of every experience.</div>
      </section>

      <section className="manifesto">
        <div className="manifesto-photo"><img src={art.studio} alt="Creative studio atmosphere"/></div>
        <div className="manifesto-copy"><div className="section-label light"><span>03 / A DIFFERENT KIND OF DAY</span><i/></div><h2 className="display">Less scrolling.<br/><em>More making.</em></h2><p>Come solo, bring your favourite people, celebrate something or absolutely nothing. We'll set the table. You bring the curiosity.</p><button className="button cream" onClick={()=>go('book')}>Make a day of it <ArrowUpRight size={17}/></button><div className="manifesto-orbit">A GOOD<br/>TIME TO<br/>MAKE</div></div>
      </section>

      <section className="gallery section" id="gallery">
        <div className="section-label"><span>04 / COLOUR IN THE WILD</span><i/></div>
        <div className="section-heading"><h2 className="display reveal">A little art.<br/><em>A lot of feeling.</em></h2><p className="reveal">Every piece has its own rhythm. Here's a little inspiration for yours.</p></div>
        <div className="gallery-grid">
          {[{src:art.ocean,label:'OCEAN STUDIES',className:'gallery-large'},{src:art.detail,label:'COLOUR STORIES',className:'gallery-small'},{src:art.abstract,label:'ABSTRACT MOMENTS',className:'gallery-small'},{src:art.floral,label:'BOTANICAL NOTES',className:'gallery-wide'}].map((item,i)=><button className={`gallery-tile ${item.className}`} key={item.label} onClick={()=>setLightbox(item)}><img src={item.src} alt={item.label}/><span>{item.label}</span><i><MoveUpRight size={18}/></i></button>)}
        </div>
        <div className="gallery-foot"><span>YOUR CREATION BELONGS HERE, TOO.</span><button className="inline-link" onClick={()=>go('book')}>Save your spot <ArrowUpRight size={16}/></button></div>
      </section>

      <section className="booking section" id="book">
        <div className="booking-copy"><div className="section-label light"><span>05 / LET'S MAKE IT HAPPEN</span><i/></div><h2 className="display">Your next<br/><em>favourite day.</em></h2><p>Tell us what you're in the mood to make. We'll help with the rest.</p><div className="booking-note"><MessageCircle size={19}/><span><small>THE FRIENDLIEST WAY TO BOOK</small><b>We'll take it from here.</b></span></div></div>
        <form className="booking-form" onSubmit={sendEnquiry}><div className="form-heading">Let's get you creating <span>✳</span></div><label>Your name<input name="name" required placeholder="Name"/></label><label>Phone / WhatsApp<input name="phone" type="tel" required placeholder="+91"/></label><label>I'm interested in<select value={chosen} onChange={e=>setChosen(e.target.value)}>{workshops.map(w=><option key={w.id}>{w.title}</option>)}<option>Private group session</option></select></label><label>A little more (optional)<textarea name="note" rows="2" placeholder="Preferred date, group size, questions..."/></label><button className="button dark" type="submit">Send an enquiry <ArrowUpRight size={17}/></button><small className="form-foot">No pressure. Just a friendly conversation.</small></form>
      </section>

      <section className="faq section" id="faq"><div><div className="section-label"><span>06 / THE LITTLE DETAILS</span><i/></div><h2 className="display reveal">Wondering<br/><em>about something?</em></h2></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={'faq-row '+(activeFaq===i?'active':'')} key={q}><button onClick={()=>setActiveFaq(activeFaq===i?-1:i)}><span>0{i+1}</span>{q}<b>{activeFaq===i?'−':'+'}</b></button><AnimatePresence initial={false}>{activeFaq===i&&<motion.div className="faq-answer" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}><p>{a}</p></motion.div>}</AnimatePresence></div>)}</div></section>
    </main>

    <footer className="footer"><div className="footer-main"><a className="logo footer-logo" href="#home"><span className="logo-symbol">R<span>✳</span></span><span>RESINVERSE<small>ART STUDIO</small></span></a><h2>Keep a little<br/><em>wonder.</em></h2><a className="footer-circle" href={whatsapp('Hi Resinverse! I would love to know more about your workshops.')} target="_blank" rel="noreferrer"><ArrowUpRight size={27}/></a></div><div className="footer-bottom"><span>© 2026 RESINVERSE STUDIO</span><span>POURED WITH CURIOSITY IN INDIA</span><a href={whatsapp('Hi Resinverse!')} target="_blank" rel="noreferrer">SAY HELLO <ArrowUpRight size={13}/></a></div></footer>
    <a className="floating-chat" href={whatsapp('Hi Resinverse! I would love to know more about your workshops.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={20}/><span>LET'S CHAT</span></a>
    <AnimatePresence>{lightbox&&<motion.div className="lightbox" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setLightbox(null)}><button className="lightbox-close" onClick={()=>setLightbox(null)}><X/></button><motion.img src={lightbox.src} alt={lightbox.label} initial={{scale:.92}} animate={{scale:1}}/><span>{lightbox.label}</span></motion.div>}</AnimatePresence>
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);
