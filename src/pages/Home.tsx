import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BarChart3, BookOpen, CheckCircle2, ChevronDown, Landmark, MapPin, Radio, ShieldCheck, Vote } from 'lucide-react';
import counties from '../data/counties.json';
import positions from '../data/electivePositions.json';

const names: Record<string,string> = {president:'President',governor:'Governor',senator:'Senator',member_national_assembly:'Member of National Assembly',woman_representative:'Woman Representative',member_county_assembly:'Member of County Assembly'};
const levels: Record<string,string> = {national:'Nationwide',county:'County',constituency:'Constituency',ward:'Ward'};
export function Home(){
 const [searchParams] = useSearchParams();
 const [county,setCounty]=useState(() => {
  const requestedCounty = searchParams.get('county');
  return counties.some((item) => item.code === requestedCounty) ? requestedCounty! : '042';
 });
 const selected=counties.find(c=>c.code===county) ?? counties[0];
 return <div className="home">
   <section className="home-hero">
    <div className="hero-copy"><div className="hero-kicker"><span className="pulse-dot"/> THE ROAD TO KENYA 2027 <span className="hero-kicker-divider">/</span> ELECTION INFORMATION</div>
       <h1>One nation.<br/><span>Six ballots.</span><br/>Every voice.</h1>
      <p>Explore Kenya's electoral structure, find your area in the historical geography, and follow official results when they become available.</p>
       <div className="hero-actions"><Link to="/elections" className="home-primary">Explore elections <ArrowRight size={17}/></Link><Link to="/coverage" className="home-outline"><Radio size={17}/> Election coverage</Link></div>
      <div className="hero-trust"><ShieldCheck size={17}/><span>Independent information · No official results · No real-money betting</span></div>
     </div>
     <div className="hero-visual" aria-label="Kenya election overview illustration"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-center"><div className="hero-flag">🇰🇪</div><strong>KENYA</strong><span>GENERAL ELECTION</span><b>2027</b></div><div className="orbit-label orbit-label-top"><Vote size={15}/> 6 BALLOTS</div><div className="orbit-label orbit-label-bottom"><MapPin size={15}/> 47 COUNTIES</div><div className="hero-grid-lines"/></div>
   </section>
   <section className="home-metrics" aria-label="Electoral structure"><div><strong>06</strong><span>Elective positions</span></div><div><strong>47</strong><span>Counties</span></div><div><strong>290</strong><span>Constituencies</span></div><div><strong>1,450</strong><span>Wards</span></div></section>
   <section className="home-section"><div className="home-section-head"><div><span className="home-overline">UNDERSTAND YOUR BALLOT</span><h2>Six positions. One election.</h2><p>Each office represents a different electoral area. Explore how Kenya's ballot is organized.</p></div><Link to="/elections" className="home-text-link">View election explorer <ArrowRight size={16}/></Link></div>
   <div className="positions-grid">{positions.map((p,i)=><Link to="/elections" className="position-card" key={p.id}><div className="position-card-top"><span className="position-index">0{i+1}</span><span className="position-icon"><Vote size={20}/></span></div><h3>{names[p.id]}</h3><div className="position-bottom"><span>{levels[p.level]}</span><ArrowRight size={17}/></div></Link>)}</div></section>
  <section className="county-explorer"><div className="county-intro"><span className="home-overline">EXPLORE BY LOCATION</span><h2>Start with your county.</h2><p>Choose one of Kenya's 47 counties. County-level offices include Governor, Senator, and Woman Representative. MP and MCA contests are organized by constituency and ward.</p><label htmlFor="county-select">Select county</label><div className="county-select-wrap"><MapPin size={18}/><select id="county-select" value={county} onChange={e=>setCounty(e.target.value)}>{counties.map(c=><option value={c.code} key={c.code}>{c.name}</option>)}</select><ChevronDown size={17}/></div><Link className="home-primary" to={`/elections?county=${county}`}>Explore {selected.name} <ArrowRight size={17}/></Link></div><div className="county-panel"><span className="county-panel-kicker">SELECTED COUNTY</span><h3>{selected.name}</h3><span className="county-code">COUNTY CODE {selected.code}</span><div className="county-row"><span>Governor</span><CheckCircle2 size={18}/></div><div className="county-row"><span>Senator</span><CheckCircle2 size={18}/></div><div className="county-row"><span>Woman Representative</span><CheckCircle2 size={18}/></div><p>Historical county, constituency and ward hierarchy uses a 2022 IEBC-derived baseline; 2027 polling-station locations are not yet available.</p></div></section>
  <section className="home-section"><div className="home-section-head"><div><span className="home-overline">ELECTION INFORMATION</span><h2>Explore with context.</h2><p>Historical geography, source-linked coverage, and official results are presented separately.</p></div></div><div className="feature-grid"><Link to="/coverage" className="feature-card"><span className="feature-icon"><Radio size={23}/></span><h3>Election coverage</h3><p>Coverage items will include publisher, source, publication time, and editorial status.</p><span className="feature-link">Explore coverage <ArrowRight size={15}/></span></Link><Link to="/results" className="feature-card"><span className="feature-icon"><BarChart3 size={23}/></span><h3>Results centre</h3><p>Browse verified and attributed results when officially available. No projected winners.</p><span className="feature-link">View results <ArrowRight size={15}/></span></Link></div></section>
  <footer className="home-footer"><div><strong>◆ KwanKura</strong><p>Explore the election. Understand the process.</p></div><div><span><Landmark size={15}/> Independent information</span><span><BookOpen size={15}/> Source-first election information</span></div></footer>
 </div>;
}
