import type { Market } from '../types/election';
// All examples are fictional and do not represent real candidates, odds or election forecasts.
export const markets: Market[] = [
  {id:'pres-1',title:'Demo Presidential Market',category:'Presidential',location:'Kenya',status:'Open',outcomes:[{id:'a',label:'Candidate A',odds:2.4},{id:'b',label:'Candidate B',odds:3.1},{id:'c',label:'Candidate C',odds:4.5}]},
  {id:'gov-1',title:'Demo Governor Market',category:'Gubernatorial',location:'Fictional County',status:'Open',outcomes:[{id:'d',label:'Candidate D',odds:1.8},{id:'e',label:'Candidate E',odds:2.8}]},
  {id:'sen-1',title:'Demo Senate Market',category:'Senatorial',location:'Fictional County',status:'Suspended',outcomes:[{id:'f',label:'Candidate F',odds:2.1},{id:'g',label:'Candidate G',odds:2.7}]}
];
