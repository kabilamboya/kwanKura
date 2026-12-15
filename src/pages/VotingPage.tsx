import React, { useState } from 'react';

/** KwanKura demonstration only. Not an IEBC voting service. */
type Position = 'President' | 'Governor' | 'Senator' | 'Member of National Assembly' | 'Woman Representative' | 'Member of County Assembly';
const positions: Position[] = ['President', 'Governor', 'Senator', 'Member of National Assembly', 'Woman Representative', 'Member of County Assembly'];
const demoCandidates = ['Candidate A', 'Candidate B', 'Candidate C'];
const parties = ['Demo Alliance', 'Civic Movement', 'Independent'];
const css = `
.kw-vote{background:#090f1b;color:#eaf2ff;padding:clamp(16px,3vw,34px);min-height:100%;font-family:Inter,system-ui,sans-serif}
.kw-vote *{box-sizing:border-box}.kw-vote h1{font-size:clamp(28px,4vw,44px);margin:12px 0}.kw-vote h2{font-size:20px;margin:0 0 14px}.kw-vote p{line-height:1.6}.kw-vote .muted{color:#9ab0cc}.kw-vote .accent{color:#19cba6}.kw-vote .eyebrow{font-size:11px;letter-spacing:2px;font-weight:800;color:#19cba6}.kw-vote .notice{padding:13px 16px;border:1px solid #66532c;background:#29261b;color:#ffdb81;border-radius:9px;margin:20px 0}.kw-vote .panel{background:#111d2e;border:1px solid #2b4059;border-radius:12px;padding:20px;margin:14px 0}.kw-vote .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.kw-vote label{display:block;font-size:13px;color:#afc1d7;margin-bottom:7px}.kw-vote select{width:100%;padding:11px;border-radius:8px;border:1px solid #435772;background:#0a1423;color:#fff}.kw-vote .candidate{display:flex;align-items:center;gap:12px;width:100%;padding:15px;text-align:left;color:#fff;background:#0a1728;border:1px solid #3a4b62;border-radius:9px;cursor:pointer;margin:8px 0}.kw-vote .candidate[aria-pressed=true]{border-color:#1bd2a9;background:#123a36}.kw-vote .candidate small{display:block;color:#9eb3ca;margin-top:4px}.kw-vote .candidate .mark{margin-left:auto}.kw-vote button{font:inherit}.kw-vote .primary{background:#18cba4;border:0;border-radius:9px;padding:13px 18px;font-weight:800;color:#06231d;cursor:pointer}.kw-vote .secondary{background:#15283c;border:1px solid #50647e;border-radius:9px;padding:12px 17px;color:#fff;cursor:pointer}.kw-vote button:disabled{opacity:.45;cursor:not-allowed}.kw-vote .actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}.kw-vote .step{font-size:12px;color:#a7bed6}.kw-vote .summary{padding:10px 0;border-bottom:1px solid #304057}.kw-vote button:focus-visible,.kw-vote select:focus-visible{outline:2px solid #f8cc64;outline-offset:3px}@media(max-width:680px){.kw-vote .grid{grid-template-columns:1fr}}
`;

export default function VotingPage() {
  const [county, setCounty] = useState('Kisumu');
  const [constituency, setConstituency] = useState('Kisumu Central');
  const [ward, setWard] = useState('Market/Milimani');
  const [step, setStep] = useState(0);
  const [choices, setChoices] = useState<Partial<Record<Position, number>>>({});
  const [submitted, setSubmitted] = useState(false);
  const areaOptions: Record<string, Record<string, string[]>> = {
    Kisumu: { 'Kisumu Central': ['Market/Milimani', 'Kondele'], 'Kisumu East': ['Kajulu', 'Kolwa East'] },
    Nairobi: { Westlands: ['Parklands/Highridge', 'Kangemi'], 'Dagoretti North': ['Kilimani', 'Kawangware'] },
  };
  const changeCounty = (value: string) => { const first = Object.keys(areaOptions[value])[0]; setCounty(value); setConstituency(first); setWard(areaOptions[value][first][0]); setChoices({}); setStep(0); };
  const changeConstituency = (value: string) => { setConstituency(value); setWard(areaOptions[county][value][0]); setChoices({}); setStep(0); };
  const reset = () => { setChoices({}); setStep(0); setSubmitted(false); };
  const complete = positions.every(p => choices[p] !== undefined);
  return <main className="kw-vote"><style>{css}</style>
    <div className="eyebrow">KWANKURA / KENYA 2027 / SIMULATED VOTING</div>
    <h1>Cast a <span className="accent">demo vote.</span></h1>
    <p className="muted">Experience six fictional ballots. This page does not cast an official vote.</p>
    <div className="notice" role="note">DEMO ONLY · Fictional candidates · Not affiliated with IEBC · No official ballot is submitted</div>
    {submitted ? <section className="panel" aria-live="polite"><h2>✓ Demo ballot submitted</h2><p>Your simulated selections were recorded for this page session only. No official vote was cast.</p><button type="button" className="secondary" onClick={reset}>Start a new demo</button></section> : <>
      <section className="panel"><h2>Electoral area</h2><p className="muted">Limited example locations for this prototype.</p><div className="grid">
        <div><label htmlFor="vote-county">County</label><select id="vote-county" value={county} onChange={e => changeCounty(e.target.value)}>{Object.keys(areaOptions).map(c => <option key={c}>{c}</option>)}</select></div>
        <div><label htmlFor="vote-const">Constituency</label><select id="vote-const" value={constituency} onChange={e => changeConstituency(e.target.value)}>{Object.keys(areaOptions[county]).map(c => <option key={c}>{c}</option>)}</select></div>
        <div><label htmlFor="vote-ward">Ward</label><select id="vote-ward" value={ward} onChange={e => {setWard(e.target.value);setChoices({});setStep(0);}}>{areaOptions[county][constituency].map(w => <option key={w}>{w}</option>)}</select></div>
      </div></section>
      {step < positions.length ? <section className="panel"><div className="step">BALLOT {step + 1} OF 6</div><h2>{positions[step]}</h2><p className="muted">Choose one fictional candidate for this position.</p>
        {demoCandidates.map((name, index) => <button type="button" className="candidate" aria-pressed={choices[positions[step]] === index} key={name} onClick={() => setChoices(prev => ({...prev, [positions[step]]: index}))}><span><strong>{name}</strong><small>{parties[index]}</small></span><span className="mark">{choices[positions[step]] === index ? '● Selected' : '○'}</span></button>)}
        <div className="actions"><button type="button" className="secondary" disabled={step === 0} onClick={() => setStep(s => s - 1)}>Back</button><button type="button" className="primary" disabled={choices[positions[step]] === undefined} onClick={() => setStep(s => s + 1)}>{step === 5 ? 'Review selections' : 'Next ballot →'}</button></div>
      </section> : <section className="panel"><h2>Review your demo ballot</h2><p className="muted">Check all six selections before confirming.</p>{positions.map(p => <div className="summary" key={p}><strong>{p}</strong><div className="muted">{choices[p] === undefined ? 'Not selected' : demoCandidates[choices[p]]}</div></div>)}<div className="actions"><button type="button" className="secondary" onClick={() => setStep(5)}>Edit selections</button><button type="button" className="primary" disabled={!complete} onClick={() => setSubmitted(true)}>Submit demo ballot</button></div></section>}
    </>}
  </main>;
}
