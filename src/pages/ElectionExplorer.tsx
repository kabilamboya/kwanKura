import { useState } from 'react';
import './ElectionExplorer.css';
import counties from '../data/counties.json';

type Position = 'president'|'governor'|'senator'|'woman_representative'|'member_national_assembly'|'member_county_assembly';
const offices: {id:Position; name:string; scope:string}[] = [
 {id:'president',name:'President',scope:'National'},
 {id:'governor',name:'Governor',scope:'County'},
 {id:'senator',name:'Senator',scope:'County'},
 {id:'woman_representative',name:'Woman Representative',scope:'County'},
 {id:'member_national_assembly',name:'Member of National Assembly',scope:'Constituency'},
 {id:'member_county_assembly',name:'Member of County Assembly',scope:'Ward'},
];
const examples: Record<string,{name:string;wards:string[] }[]> = {
 '042':[{name:'Kisumu Central',wards:['Railways','Migosi','Shaurimoyo Kaloleni','Market Milimani','Kondele']},{name:'Kisumu East',wards:['Kajulu','Kolwa East','Manyatta B','Nyalenda A','Kolwa Central']}],
 '047':[{name:'Westlands',wards:['Kitisuru','Parklands/Highridge','Karura','Kangemi','Mountain View']}],
 '001':[{name:'Mvita',wards:['Mji Wa Kale/Makadara','Tudor','Tononoka','Shimanzi/Ganjoni','Majengo']}]
};
export default function ElectionExplorer(){
 const [county,setCounty]=useState('042');
 const [constituency,setConstituency]=useState('');
 const [ward,setWard]=useState('');
 const [office,setOffice]=useState<Position>('governor');
 const [submitted,setSubmitted]=useState(false);
 const [search,setSearch]=useState('');
 const countyName=counties.find(c=>c.code===county)?.name??'';
 const constituencies=examples[county]??[];
 const wards=constituencies.find(c=>c.name===constituency)?.wards??[];
 const scope=offices.find(o=>o.id===office)!;
 const needsConstituency=scope.scope==='Constituency'||scope.scope==='Ward';
 const needsWard=scope.scope==='Ward';
 const valid=!needsConstituency||!!constituency&&(!needsWard||!!ward);
 const reset=()=>{setCounty('042');setConstituency('');setWard('');setOffice('governor');setSubmitted(false);setSearch('')};
 return <div className="ke-explorer">
  <div className="ke-breadcrumb">KWANKURA <span>/</span> ELECTION EXPLORER <span>/</span> 2027</div>
  <div className="ke-head"><div><span className="ke-tag">KENYA GENERAL ELECTION · 2027</span><h1>Explore your <em>ballot.</em></h1><p>Choose a location and elective position to explore the correct electoral contest. Candidate and result data will appear once verified.</p></div><div className="ke-head-badge">🇰🇪 <strong>6</strong><span>ELECTIVE POSITIONS</span></div></div>
  <div className="ke-layout"><section className="ke-form"><div className="ke-section-title"><span>01</span><div><h2>Select your electoral area</h2><p>Start with a county, then narrow down if needed.</p></div></div>
   <label htmlFor="ke-county">County <b>*</b></label><select id="ke-county" value={county} onChange={e=>{setCounty(e.target.value);setConstituency('');setWard('');setSubmitted(false)}}>{counties.map(c=><option key={c.code} value={c.code}>{c.name} ({c.code})</option>)}</select>
   <div className="ke-two"><div><label htmlFor="ke-constituency">Constituency {needsConstituency&&<b>*</b>}</label><select id="ke-constituency" value={constituency} disabled={!constituencies.length} onChange={e=>{setConstituency(e.target.value);setWard('');setSubmitted(false)}}><option value="">{constituencies.length?'Select constituency':'Dataset pending'}</option>{constituencies.map(c=><option key={c.name}>{c.name}</option>)}</select></div><div><label htmlFor="ke-ward">Ward {needsWard&&<b>*</b>}</label><select id="ke-ward" value={ward} disabled={!constituency} onChange={e=>{setWard(e.target.value);setSubmitted(false)}}><option value="">{constituency?'Select ward':'Select constituency first'}</option>{wards.map(w=><option key={w}>{w}</option>)}</select></div></div>
   <p className="ke-help">Constituencies and wards are illustrative subsets for Kisumu, Nairobi and Mombasa only. Other county datasets are pending verification.</p>
   <div className="ke-divider"/><div className="ke-section-title"><span>02</span><div><h2>Choose an elective position</h2><p>One of the six ballot contests.</p></div></div>
   <div className="ke-offices">{offices.map((o,i)=><button type="button" key={o.id} className={office===o.id?'ke-office selected':'ke-office'} aria-pressed={office===o.id} onClick={()=>{setOffice(o.id);setSubmitted(false)}}><span className="ke-office-number">0{i+1}</span><span><strong>{o.name}</strong><small>{o.scope} contest</small></span><span className="ke-radio"/></button>)}</div>
   <div className="ke-actions"><button type="button" className="ke-reset" onClick={reset}>Reset form</button><button type="button" className="ke-submit" disabled={!valid} onClick={()=>setSubmitted(true)}>Explore election →</button></div>
  </section><aside className="ke-aside"><div className="ke-summary"><span className="ke-tag">YOUR SELECTION</span><h2>Election overview</h2><div className="ke-summary-row"><span>Election</span><strong>Kenya 2027</strong></div><div className="ke-summary-row"><span>County</span><strong>{countyName}</strong></div><div className="ke-summary-row"><span>Constituency</span><strong>{constituency||'Not selected'}</strong></div><div className="ke-summary-row"><span>Ward</span><strong>{ward||'Not selected'}</strong></div><div className="ke-summary-row"><span>Position</span><strong>{scope.name}</strong></div><div className="ke-summary-row"><span>Contest scope</span><strong>{scope.scope}</strong></div><div className="ke-summary-status">● {submitted?'Selection ready':'Awaiting selection'}</div></div><div className="ke-info"><strong>How results are organized</strong><p>Presidential votes are counted at polling stations and constituency tallies are submitted to the national tallying centre. Other contests follow their respective electoral areas.</p></div></aside></div>
  {submitted&&<section className="ke-results" aria-live="polite"><span className="ke-tag">CONTEST PREVIEW</span><h2>{scope.name} · {scope.scope==='National'?'Kenya':scope.scope==='County'?countyName:scope.scope==='Constituency'?constituency:ward}</h2><p>Candidate nominations and 2027 results are not loaded. No official results or predictions are shown.</p><label htmlFor="ke-candidate-search">Search candidates (when available)</label><input id="ke-candidate-search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Candidate search unavailable until verified data is loaded" disabled/><div className="ke-empty">No verified candidate records available for this contest.</div></section>}
 </div>;
}
