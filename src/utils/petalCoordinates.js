const TAU=Math.PI*2
const GOLDEN_ANGLE=Math.PI*(3-Math.sqrt(5))
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const cubic=(a,b,c,d,t)=>{const s=1-t;return a.map((v,i)=>s**3*v+3*s*s*t*b[i]+3*s*t*t*c[i]+t**3*d[i])}
export function createFlowerGuides(petalCount=72){
 const stem=Array.from({length:240},(_,i)=>{const t=i/239;return cubic([0,.02,0],[.2,1.7,.04],[-.22,4,-.05],[0,6,0],t)})
 const leaves=[0,1,2].map(index=>{const side=index===1?-1:1,y=1.25+index*1.05,angle=side*(index===2?.86:1.03);return Array.from({length:96},(_,i)=>{const t=i/95,width=Math.sin(Math.PI*t)*(.22+index*.025);return[side*(t*(1+index*.12))+Math.sin(t*Math.PI)*.08,y+t*.12+Math.cos(t*Math.PI)*.1,Math.sin(t*Math.PI)*width+Math.sin(angle)*t*.12]})})
 const sepals=Array.from({length:5},(_,i)=>{const angle=i*TAU/5;return Array.from({length:34},(_,j)=>{const t=j/33,r=.18+t*.72;return[Math.cos(angle)*r,5.75-t*.5,Math.sin(angle)*r]})})
 const petals=Array.from({length:petalCount},(_,i)=>{const ring=Math.floor(i/12),angle=i*GOLDEN_ANGLE,ringT=ring/Math.max(1,Math.ceil(petalCount/12)-1),length=.72+ringT*1.18,width=.22+ringT*.42,root=.06+ringT*.1;const points=Array.from({length:70},(_,j)=>{const t=j/69,side=Math.sin(t*Math.PI)*width,r=root+t*length,x=Math.cos(angle)*r-Math.sin(angle)*side,z=Math.sin(angle)*r+Math.cos(angle)*side,y=6+Math.sin(t*Math.PI)*(.12+ringT*.38)-t*t*(.08+ringT*.18);return[x,y,z]});return{points,ring,angle,size:.82+ringT*.6,delay:10+(1-ringT)*8.2}})
 const centre=[0,6.05,0],bud=Array.from({length:100},(_,i)=>{const t=i/99,a=t*Math.PI*8,r=.025+t*.12;return[Math.cos(a)*r,6.0+Math.sin(t*Math.PI)*.06,Math.sin(a)*r]})
 const domes=[0,1].map(dome=>Array.from({length:180},(_,i)=>{const t=i/179,angle=t*Math.PI*14+dome*Math.PI,r=.035+t*(dome?.34:.22);return[Math.cos(angle)*r,centre[1]+dome*.09+Math.sin(t*Math.PI)*.13,Math.sin(angle)*r]}))
 return{stem,leaves,sepals,petals,bud,domes,centre}
}
export function sampleGuide(points,count){const result=[];for(let i=0;i<count;i++){const t=count===1?0:(i+.5)/count,index=clamp(t*(points.length-1),0,points.length-1),low=Math.floor(index),high=Math.min(points.length-1,low+1),mix=index-low,position=points[low].map((v,a)=>v+(points[high][a]-v)*mix),before=points[Math.max(0,low-1)],after=points[Math.min(points.length-1,high+1)],tangent=after.map((v,a)=>v-before[a]),length=Math.hypot(...tangent)||1;result.push({position,tangent:tangent.map(v=>v/length),t})}return result}