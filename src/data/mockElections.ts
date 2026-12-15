import type { Market } from '../types/election';
// All examples are fictional and do not represent real candidates, odds or election forecasts.
export const markets: Market[] = [
  {id:'pres-1',title:'Presidential contest · Kenya',category:'Presidential',location:'Nationwide',status:'Open',outcomes:[{id:'a',label:'Candidate A',odds:2.4},{id:'b',label:'Candidate B',odds:3.1},{id:'c',label:'Candidate C',odds:4.5}]},
  {id:'gov-042',title:'Governor contest · Kisumu',category:'County · Governor',location:'Kisumu County',status:'Open',outcomes:[{id:'d',label:'Candidate D',odds:1.8},{id:'e',label:'Candidate E',odds:2.8}]},
  {id:'sen-047',title:'Senator contest · Nairobi',category:'County · Senator',location:'Nairobi County',status:'Open',outcomes:[{id:'f',label:'Candidate F',odds:2.1},{id:'g',label:'Candidate G',odds:2.7}]},
  {id:'gov-001',title:'Governor contest · Mombasa',category:'County · Governor',location:'Mombasa County',status:'Open',outcomes:[{id:'h',label:'Candidate H',odds:2.2},{id:'i',label:'Candidate I',odds:3.4}]},
  {id:'sen-042',title:'Senator contest · Kisumu',category:'County · Senator',location:'Kisumu County',status:'Suspended',outcomes:[{id:'j',label:'Candidate J',odds:1.9},{id:'k',label:'Candidate K',odds:2.6}]}
];
