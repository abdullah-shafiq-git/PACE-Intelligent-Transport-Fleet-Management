export const money=(n:number)=>new Intl.NumberFormat('en-PK',{style:'currency',currency:'PKR',maximumFractionDigits:0}).format(n).replace('PKR','Rs.');
export const dateTime=(v:string|number)=>new Intl.DateTimeFormat('en-PK',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Karachi'}).format(new Date(v));
export const freshness=(ms:number)=>{const s=(Date.now()-ms)/1000;return s<=30?'Fresh':s<=300?'Stale':'Lost'};
export const cx=(...x:(string|false|undefined)[])=>x.filter(Boolean).join(' ');
