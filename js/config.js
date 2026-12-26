export const defaults={size:4,points:5,attempts:3,duration:120,difficulty:'Normal',map:'Village',time:'Afternoon',quality:'Medium',sensitivity:1,opacity:.75,scale:1,left:false,sfx:.6,music:.2,skin:0,color:'#e99c3d',ball:0};
export const maps=['Village','School','Courtyard','Riverside','Festival'];
export const teams=['Village Tigers','School Strikers','Riverside Warriors','Sunset Falcons','Ground Kings'];
export function load(){try{return JSON.parse(localStorage.getItem('pitthu-v1'))||{}}catch{return {}}}
export function save(data){try{localStorage.setItem('pitthu-v1',JSON.stringify(data))}catch{}}
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
