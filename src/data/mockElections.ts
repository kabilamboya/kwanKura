import type { Market } from '../types/election';
// Examples and odds are illustrative only; named presidential outcomes are not confirmed nominees or forecasts.
export const markets: Market[] = [
  {id:'pres-1',title:'Presidential contest · Kenya',category:'Presidential',betCategory:'President',location:'Nationwide',status:'Open',outcomes:[{id:'ruto',label:'WILLIAM RUTO',odds:2.4},{id:'sifuna',label:'WATENYA SIFUNA',odds:3.1},{id:'dida',label:'MOHAMED DIDA',odds:4.5},{id:'kalonzo',label:'KALONZO MUSYOKA',odds:5.2},{id:'gachagua',label:'RIGATHI GACHAGUA',odds:5.8}]},
  {id:'gov-042',title:'Governor contest · Kisumu',category:'County · Governor',betCategory:'Governor',location:'Kisumu County',status:'Open',outcomes:[{id:'d',label:'Candidate D',odds:1.8},{id:'e',label:'Candidate E',odds:2.8},{id:'m',label:'Candidate M',odds:3.3}]},
  {id:'sen-047',title:'Senator contest · Nairobi',category:'County · Senator',betCategory:'Senator',location:'Nairobi City County',status:'Open',outcomes:[{id:'f',label:'Candidate F',odds:2.1},{id:'g',label:'Candidate G',odds:2.7},{id:'n',label:'Candidate N',odds:3.4}]},
  {id:'gov-001',title:'Governor contest · Mombasa',category:'County · Governor',betCategory:'Governor',location:'Mombasa County',status:'Open',outcomes:[{id:'h',label:'Candidate H',odds:2.2},{id:'i',label:'Candidate I',odds:3.4}]},
  {id:'sen-042',title:'Senator contest · Kisumu',category:'County · Senator',betCategory:'Senator',location:'Kisumu County',status:'Open',outcomes:[{id:'j',label:'Candidate J',odds:1.9},{id:'k',label:'Candidate K',odds:2.6}]},
  {id:'wr-042',title:'Woman Representative contest · Kisumu',category:'County · Woman Representative',betCategory:'Woman Representative',location:'Kisumu County',status:'Open',outcomes:[{id:'o',label:'Candidate O',odds:2.0},{id:'p',label:'Candidate P',odds:3.0}]},
  {id:'mp-001',title:'MP contest · Westlands',category:'National Assembly · MP',betCategory:'Member of National Assembly',location:'Westlands Constituency',status:'Open',outcomes:[{id:'q',label:'Candidate Q',odds:1.9},{id:'r',label:'Candidate R',odds:2.9}]},
  {id:'mca-042',title:'MCA contest · Railways',category:'County Assembly · MCA',betCategory:'Member of County Assembly',location:'Railways Ward, Kisumu Central',status:'Open',outcomes:[{id:'s',label:'Candidate S',odds:2.1},{id:'t',label:'Candidate T',odds:2.8}]}
];
