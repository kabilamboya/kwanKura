import React, { useState } from 'react';

/** Fictional prediction prototype. No polling data, election results, or real-money betting. */
type Position = 'President' | 'Governor' | 'Senator' | 'Member of National Assembly' | 'Woman Representative' | 'Member of County Assembly';
const positions: Position[] = ['President','Governor','Senator','Member of National Assembly','Woman Representative','Member of County Assembly'];
const names = ['Candidate A','Candidate B','Candidate C','Candidate D'];
const parties = ['Demo Alliance','Civic Movement','Unity Party','Independent'];
const percentages = [42,31,18,9]; // illustrative only, not derived from users or polls
const areas: Record<string,Record<string,string[]>> = {
  Kisumu: {'Kisumu Central':['Market/Milimani','Kondele'],'Kisumu East':['Kajulu','Kolwa East']},
  Nairobi: {Westlands:['Parklands/Highridge','Kangemi'],'Dagoretti North':['Kilimani','Kawangware']},
};
const css = `.kw-pred{background:#090f1b;color:#eaf2ff;padding:clamp(16px,3vw,34px);font-family:Inter,system-ui,sans-serif;min-height:100%}.kw-pred *{box-sizing:border-box}.kw-pred h1{font-size:clamp(28px,4vw,44px);margin:12px 0}.kw-pred h2{font-size:19px;margin:0 0 12px}.kw-pred p{line-height:1.55}.kw-pred .muted{color:#9cb2ce}.kw-pred .green,.kw-pred .eyebrow{color:#1bd1a7}.kw-pred .eyebrow{font-size:11px;letter-spacing:2px;font-weight:800}.kw-pred .notice{border:1px solid #6b5526;background:#292719;color:#ffd06a;padding:13px;border-radius:9px;margin:20px 0}.kw-pred .layout{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(230px,1fr);gap:14px}.kw-pred .panel{background:#111d2e;border:1px solid #2b4059;border-radius:12px;padding:19px;margin-bottom:14px}.kw-pred .filters{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 0}.kw-pred label{display:block;font-size:12px;color:#a8bdd5;margin-bottom:7px}.kw-pred select{width:100%;padding:11px;border-radius:8px;border:1px solid #435772;background:#0a1423;color:#fff}.kw-pred button{font:inherit}.kw-pred .candidate{display:flex;align-items:center;width:100%;gap:10px;padding:14px;text-align:left;color:#fff;background:#0a1728;border:1px solid #3a4b62;border-radius:9px;cursor:pointer;margin:8px 0}.kw-pred .candidate[aria-pressed=true]{border-color:#1bd2a9;background:#123a36}.kw-pred .candidate small{display:block;color:#9eb3ca;margin-top:4px}.kw-pred .candidate .mark{margin-left:auto}.kw-pred .primary{background:#18cba4;border:0;border-radius:9px;padding:13px 18px;font-weight:800;color:#06231d;cursor:pointer;width:100%;margin-top:12px}.kw-pred button:disabled{opacity:.45;cursor:not-allowed}.kw-pred .bar{height:8px;background:#2c3c52;border-radius:8px;overflow:hidden;margin:7px 0 15px}.kw-pred .fill{height:100%;background:#1bd1a7}.kw-pred .row{display:flex;justify-content:space-between;gap:10px;font-size:13px}.kw-pred .history{padding:11px 0;border-bottom:1px solid #304057;font-size:13px}.kw-pred button:focus-visible,.kw-pred select:focus-visible{outline:2px solid #ffcc6c;outline-offset:3px}@media(max-width:680px){.kw-pred .layout,.kw-pred .filters{grid-template-columns:1fr}}`;

export default function PredictionsPage() {
  const [position,setPosition] = useState<Position>('President');
  const [county,setCounty] = useState('Kisumu');
  const [constituency,setConstituency] = useState('Kisumu Central');
  const [ward,setWard] = useState('Market/Milimani');
  const [selected,setSelected] = useState<number | null>(null);
  const [saved,setSaved] = useState<Record<string,number>>({});
  const [message,setMessage] = useState('Select a candidate to make a prediction.');
  const needsConstituency = position === 'Member of National Assembly' || position === 'Member of County Assembly';
  const needsWard = position === 'Member of County Assembly';
  const key = [position,...(position === 'President'?[]:[county]),...(needsConstituency?[constituency]:[]),...(needsWard?[ward]:[])].join('|');
  const activeChoice = selected ?? saved[key] ?? null;
  const updatePosition = (p: Position) => {setPosition(p);setSelected(null);setMessage('Select a candidate to make a prediction.');};
  const changeCounty = (value: string) => {const first=Object.keys(areas[value])[0];setCounty(value);setConstituency(first);setWard(areas[value][first][0]);setSelected(null);};
  const changeConstituency = (value: string) => {setConstituency(value);setWard(areas[county][value][0]);setSelected(null);};
  const entries=Object.entries(saved);
  const distinctPositions=new Set(entries.map(([k])=>k.split('|')[0])).size;
  return <main className="kw-pred"><style>{css}</style><div className="eyebrow">KWANKURA / KENYA 2027 / PREDICTIONS</div><h1>Predict the <span className="green">outcome.</span></h1><p className="muted">Choose who you think will win each fictional election. Predictions are not votes.</p><div className="notice">DEMO ONLY · Fictional candidates and illustrative percentages · Not affiliated with IEBC · No real-money betting</div>
    <div className="layout"><section className="panel"><div className="eyebrow">01 / MAKE A PREDICTION</div><h2 style={{marginTop:12}}>Choose a predicted winner</h2><p className="muted">{distinctPositions} of 6 elective positions predicted this session.</p><div className="filters">
      <div><label htmlFor="pred-position">Elective position</label><select id="pred-position" value={position} onChange={e=>updatePosition(e.target.value as Position)}>{positions.map(p=><option key={p}>{p}</option>)}</select></div>
      {position!=='President'&&<div><label htmlFor="pred-county">County</label><select id="pred-county" value={county} onChange={e=>changeCounty(e.target.value)}>{Object.keys(areas).map(c=><option key={c}>{c}</option>)}</select></div>}
      {needsConstituency&&<div><label htmlFor="pred-const">Constituency</label><select id="pred-const" value={constituency} onChange={e=>changeConstituency(e.target.value)}>{Object.keys(areas[county]).map(c=><option key={c}>{c}</option>)}</select></div>}
      {needsWard&&<div><label htmlFor="pred-ward">Ward</label><select id="pred-ward" value={ward} onChange={e=>{setWard(e.target.value);setSelected(null);}}>{areas[county][constituency].map(w=><option key={w}>{w}</option>)}</select></div>}
    </div><h2>{position}</h2>{names.map((name,i)=><button type="button" key={name} className="candidate" aria-pressed={activeChoice===i} onClick={()=>{setSelected(i);setMessage('Ready to save your prediction.');}}><span><strong>{name}</strong><small>{parties[i]}</small></span><span className="mark">{activeChoice===i?'● Selected':'○'}</span></button>)}<button type="button" className="primary" disabled={activeChoice===null} onClick={()=>{if(activeChoice===null)return;setSaved(prev=>({...prev,[key]:activeChoice}));setSelected(null);setMessage('✓ Prediction saved for this session. No vote was cast.');}}>{saved[key]===undefined?'Save prediction':'Update prediction'}</button><p className="muted" aria-live="polite">{message}</p></section>
    <aside><section className="panel"><div className="eyebrow">02 / COMMUNITY FORECAST</div><h2 style={{marginTop:12}}>Illustrative distribution</h2><p className="muted">Fixed sample figures, not real polling, votes or user-generated forecasts.</p>{names.map((n,i)=><div key={n}><div className="row"><span>{n}</span><strong>{percentages[i]}%</strong></div><div className="bar"><div className="fill" style={{width:`${percentages[i]}%`}} /></div></div>)}</section><section className="panel"><div className="eyebrow">03 / YOUR ACTIVITY</div><h2 style={{marginTop:12}}>Prediction history</h2>{entries.length===0?<p className="muted">No predictions saved yet.</p>:entries.slice(-10).reverse().map(([k,i])=><div className="history" key={k}><strong>{k.split('|')[0]}</strong><div className="muted">{names[i]} · {k.split('|').slice(1).join(' / ')||'National'}</div></div>)}</section></aside></div>
  </main>;
}
