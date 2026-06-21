'use client';

import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, Box, Check, ChevronRight, Download, Globe2, Layers3, Mail, Menu, MessageCircle, PackageCheck, Phone, Play, Quote, Scissors, ShieldCheck, Sparkles, Upload, X } from 'lucide-react';

const products = [
  {name:'Satchels', code:'01', pos:'12% 55%'}, {name:'Handbags',code:'02',pos:'3% 54%'}, {name:'Briefcases',code:'03',pos:'48% 47%'},
  {name:'Backpacks',code:'04',pos:'87% 33%'}, {name:'Travel Bags',code:'05',pos:'78% 77%'}, {name:'Small Leather Goods',code:'06',pos:'35% 86%'}
];
const capabilities = [
  ['OEM Manufacturing','Precision production against your approved tech pack and specifications.'],
  ['ODM Development','From initial direction to a production-ready, market-relevant collection.'],
  ['Private Label','Your identity, applied with discretion—from debossing to packaging.'],
  ['Custom Development','Materials, hardware, construction and finish tailored to your brief.']
];
const reasons = ['Genuine leather expertise','Skilled artisan craftsmanship','Competitive manufacturing costs','Strict multi-stage quality control','Reliable production schedules','Export documentation support','Custom branding & packaging','Dedicated account management'];
const process = [
  ['01','Brief','Share references, target price, market and quantities.'],
  ['02','Develop','Material selection, pattern engineering and prototyping.'],
  ['03','Approve','Sample review, refinement and pre-production sign-off.'],
  ['04','Produce','Controlled production with in-line quality monitoring.'],
  ['05','Deliver','Final inspection, export packing and dispatch support.']
];

export default function Home(){
  const [menu,setMenu]=useState(false); const [sent,setSent]=useState(false); const [scrolled,setScrolled]=useState(false);
  useEffect(()=>{const fn=()=>setScrolled(window.scrollY>30);addEventListener('scroll',fn);return()=>removeEventListener('scroll',fn)},[]);
  const go=(id:string)=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMenu(false)};
  return <main>
    <header className={scrolled?'nav scrolled':'nav'}>
      <button className="brand" onClick={()=>scrollTo({top:0,behavior:'smooth'})} aria-label="Satchel Fashion home"><span className="brand-mark">SF</span><span><b>SATCHEL</b><small>FASHION · KOLKATA</small></span></button>
      <nav className={menu?'navlinks open':'navlinks'}>
        {['Products','Capabilities','Process','Quality','Export'].map(x=><button key={x} onClick={()=>go(x.toLowerCase())}>{x}</button>)}
        <button className="nav-cta" onClick={()=>go('inquiry')}>Start a project <ArrowRight size={15}/></button>
      </nav>
      <button className="menu" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button>
    </header>

    <section className="hero">
      <div className="hero-bg"/><div className="hero-shade"/>
      <div className="hero-copy reveal">
        <p className="eyebrow"><span/> Crafted in India. Made for the world.</p>
        <h1>Leather goods,<br/><em>made exceptional.</em></h1>
        <p className="hero-desc">Premium OEM, ODM and private-label manufacturing for discerning brands, retailers and importers across Europe.</p>
        <div className="hero-actions"><button className="btn gold" onClick={()=>go('inquiry')}>Request a quote <ArrowRight size={17}/></button><button className="btn line" onClick={()=>go('capabilities')}><Play size={15} fill="currentColor"/> Our capabilities</button></div>
      </div>
      <div className="hero-trust"><span><ShieldCheck/> Export ready</span><span><Scissors/> OEM & ODM</span><span><Sparkles/> Private label</span><span><Globe2/> Global shipping</span></div>
      <button className="scroll" onClick={()=>go('intro')}><span>DISCOVER</span><ArrowDown size={16}/></button>
    </section>

    <section className="intro section" id="intro">
      <div><p className="kicker">THE SATCHEL STANDARD</p><h2>Where heritage craft meets<br/><i>modern manufacturing.</i></h2></div>
      <div className="intro-copy"><p>We help ambitious brands turn ideas into beautifully made leather collections—combining hands-on craftsmanship, responsive development and reliable export support.</p><button className="text-link" onClick={()=>go('capabilities')}>Explore how we work <ArrowRight size={17}/></button></div>
      <div className="stats"><div><strong>2017</strong><span>GST registered</span></div><div><strong>100%</strong><span>Final inspection</span></div><div><strong>EU</strong><span>Export focused</span></div><div><strong>1:1</strong><span>Account support</span></div></div>
    </section>

    <section className="products section" id="products">
      <div className="section-head"><div><p className="kicker">WHAT WE MAKE</p><h2>A collection built<br/>around <i>your brand.</i></h2></div><p>From structured work bags to refined small leather goods, every product can be developed to your design, material and brand requirements.</p></div>
      <div className="product-grid">
        {products.map((p,i)=><article key={p.name} className={'product p'+i} style={{'--pos':p.pos} as React.CSSProperties}><div className="product-overlay"/><span>{p.code}</span><div><h3>{p.name}</h3><button onClick={()=>go('inquiry')}>Explore category <ArrowRight size={15}/></button></div></article>)}
      </div>
    </section>

    <section className="capabilities" id="capabilities">
      <div className="cap-photo"><div className="floating-note"><Layers3/><span>FROM FIRST SKETCH<br/>TO FINAL SHIPMENT</span></div></div>
      <div className="cap-copy"><p className="kicker light">BUILT AROUND YOUR BRIEF</p><h2>Your collection.<br/><i>Our craft.</i></h2><p>We work as an extension of your product team, with flexible development pathways for emerging labels and established buyers alike.</p>
        <div className="accordion">{capabilities.map((c,i)=><details key={c[0]} open={i===0}><summary><span>0{i+1}</span>{c[0]}<ChevronRight/></summary><p>{c[1]}</p></details>)}</div>
        <button className="btn gold" onClick={()=>go('inquiry')}>Discuss your project <ArrowRight size={17}/></button>
      </div>
    </section>

    <section className="why section">
      <p className="kicker">WHY SATCHEL FASHION</p><div className="why-top"><h2>Made with purpose.<br/><i>Delivered with precision.</i></h2><Quote size={54}/></div>
      <div className="reason-grid">{reasons.map((r,i)=><div key={r}><span>{String(i+1).padStart(2,'0')}</span><p>{r}</p><Check size={17}/></div>)}</div>
    </section>

    <section className="process section" id="process">
      <div className="section-head inverse"><div><p className="kicker light">HOW WE WORK</p><h2>A clear path from<br/><i>concept to collection.</i></h2></div><p>Transparent development, disciplined approvals and one accountable point of contact from enquiry to dispatch.</p></div>
      <div className="process-row">{process.map(p=><article key={p[0]}><span>{p[0]}</span><div className="process-dot"/><h3>{p[1]}</h3><p>{p[2]}</p></article>)}</div>
    </section>

    <section className="quality section" id="quality">
      <div className="quality-card"><p className="kicker">QUALITY, BUILT IN</p><h2>Every product inspected<br/><i>before shipment.</i></h2><p>Quality is not a final gate. It is monitored at every critical stage—from incoming leather and cutting accuracy to stitch consistency, hardware function and export packing.</p><div className="qc-tags">{['Material','Cutting','In-line','Final product','Packaging','Export'].map((x,i)=><span key={x}><b>{i+1}</b>{x}</span>)}</div></div>
      <div className="materials"><div><p className="kicker">LEATHER & MATERIALS</p><h3>Chosen for the hand.<br/>Specified for performance.</h3></div><ul><li>Full-grain leather</li><li>Top-grain leather</li><li>Vegetable-tanned options</li><li>Custom linings</li><li>Premium hardware</li><li>Brand-specified materials</li></ul></div>
    </section>

    <section className="export section" id="export">
      <div className="export-copy"><p className="kicker light">EXPORT EXPERTISE</p><h2>Kolkata to Europe,<br/><i>with confidence.</i></h2><p>We support buyers with commercial documentation, HS-code coordination, export-standard packaging and logistics readiness—keeping every shipment clear and accountable.</p><div className="export-list"><span><PackageCheck/> Export documentation</span><span><Box/> Packaging standards</span><span><Globe2/> Shipping support</span><span><ShieldCheck/> Compliance ready</span></div></div>
      <div className="map" aria-label="European export coverage"><svg viewBox="0 0 580 440"><path d="M77 129l37-36 46-14 37 14 41-29 43 14 33-29 53 16 45-8 32 33 52 12 29 47-25 41 10 46-45 26-20 53-47 20-36 45-48-13-37 27-49-14-16-40-47-22-6-46-31-28 11-43-25-35 17-38-16-34z"/><g>{['UK','NL','BE','DE','FR','CH','IT','ES','DK','SE'].map((x,i)=><circle key={x} cx={[151,231,220,274,211,270,304,177,282,330][i]} cy={[158,163,180,180,232,236,286,303,123,91][i]} r="6"/> )}</g></svg><div className="map-label"><span>EUROPE</span><b>10 priority markets</b></div></div>
    </section>

    <section className="story section"><div className="story-quote"><Quote/><blockquote>“A capable manufacturing partner should make complexity feel simple.”</blockquote><p>That is the standard we bring to sampling, production and export support.</p></div><div className="case"><p className="kicker">PARTNERSHIP IN PRACTICE</p><h3>Private-label launch<br/>for a European lifestyle brand</h3><div><span>THE BRIEF</span><p>A cohesive, premium capsule with a controlled target price and custom brand details.</p></div><div><span>OUR APPROACH</span><p>Material rationalisation, two-stage sampling, custom hardware and unified packaging.</p></div><div><span>THE OUTCOME</span><p>A production-ready range supported by a repeatable quality framework.</p></div></div></section>

    <section className="inquiry section" id="inquiry">
      <div className="inquiry-intro"><p className="kicker">START A CONVERSATION</p><h2>Have a collection<br/><i>in mind?</i></h2><p>Tell us what you are building. Our export team will review your requirements and respond with the right next step.</p><div className="direct"><a href="tel:+919903486507"><Phone/> +91 99034 86507</a><div><Globe2/> Kolkata · India</div><a href="https://wa.me/919903486507"><MessageCircle/> WhatsApp export desk</a></div></div>
      <form className="rfq" onSubmit={e=>{e.preventDefault();setSent(true)}}>{sent?<div className="success"><span><Check/></span><h3>Thank you. Your brief is in.</h3><p>Our team will review the details and get back to you shortly.</p><button type="button" className="text-link" onClick={()=>setSent(false)}>Send another enquiry <ArrowRight/></button></div>:<>
        <div className="form-head"><span>MANUFACTURING ENQUIRY</span><small>All fields marked * are required</small></div><div className="fields"><label>Name *<input required placeholder="Your full name"/></label><label>Work email *<input required type="email" placeholder="name@company.com"/></label><label>Company *<input required placeholder="Company name"/></label><label>Country *<select required defaultValue=""><option value="" disabled>Select country</option>{['Germany','France','Italy','Spain','Netherlands','Belgium','Sweden','Denmark','Switzerland','United Kingdom','Other'].map(x=><option key={x}>{x}</option>)}</select></label><label>Product category *<select required defaultValue=""><option value="" disabled>Select category</option>{products.map(x=><option key={x.name}>{x.name}</option>)}</select></label><label>Estimated quantity<select><option>Under 250 units</option><option>250–500 units</option><option>500–1,000 units</option><option>1,000+ units</option></select></label><label className="wide">Tell us about your project *<textarea required placeholder="Products, materials, target timing and any custom requirements…"/></label><label className="upload wide"><Upload/><span><b>Attach a tech pack or reference</b><small>PDF, JPG, PNG · up to 10MB</small></span><input type="file" accept=".pdf,.jpg,.jpeg,.png"/></label></div><button className="btn black" type="submit">Send manufacturing enquiry <ArrowRight/></button><small className="privacy">Your project details are treated as confidential.</small></>}
      </form>
    </section>

    <footer><div className="footer-main"><div className="footer-brand"><span className="brand-mark">SF</span><h3>SATCHEL<br/>FASHION</h3><p>Premium leather goods manufacturing<br/>for global brands.</p></div><div><span className="foot-title">EXPLORE</span><button onClick={()=>go('products')}>Products</button><button onClick={()=>go('capabilities')}>Capabilities</button><button onClick={()=>go('process')}>Our process</button><button onClick={()=>go('quality')}>Quality</button></div><div><span className="foot-title">BUSINESS</span><button onClick={()=>go('inquiry')}>Request a quote</button><button onClick={()=>go('inquiry')}>Factory consultation</button><button onClick={()=>go('export')}>Export support</button><a href="/satchel-fashion-capability-profile.txt" download><Download/> Capability profile</a></div><div><span className="foot-title">KOLKATA OFFICE</span><p>43/C, Topsia Road<br/>Tiljala, Kolkata 700039<br/>West Bengal, India</p><a href="tel:+919903486507">+91 99034 86507</a></div></div><div className="footer-bottom"><span>© 2026 Satchel Fashion. All rights reserved.</span><span>GSTIN 19ADFPT5523P1ZT</span><span>OEM · ODM · PRIVATE LABEL</span></div></footer>
    <a className="whatsapp" href="https://wa.me/919903486507" aria-label="WhatsApp Satchel Fashion"><MessageCircle/></a>
  </main>
}
