import{createFlowerGuides,sampleGuide}from'./petalCoordinates.js'
const seeded=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
const PALETTE={petal:['#e96d9e','#f58ab5','#ffc1d6','#ffd9e5'],leaf:['#4ebc7d','#74d99b','#b1edbd'],stem:['#62c98a','#9be4a9'],sepal:['#a7dca5','#65bd83'],centre:['#f8a7c6','#ffdbbd']}
const hexColor=h=>{const v=Number.parseInt(h.slice(1),16);return[(v>>16&255)/255,(v>>8&255)/255,(v&255)/255]}
export function buildTypographyInstances({petalCount=72,density=1}={}){
 const guides=createFlowerGuides(petalCount),instances=[];let seed=1
 const pushPath=(points,count,type,delay,size=1,colors=PALETTE.petal)=>{for(const sample of sampleGuide(points,Math.max(2,Math.round(count*density)))){const p=sample.position,when=typeof delay==='function'?delay(sample.t):delay;instances.push({open:p,closed:[p[0]+(seeded(seed)-.5)*4.5,p[1]+1.8+seeded(seed+3)*3.2,p[2]+(seeded(seed+5)-.5)*4.5],tangent:sample.tangent,normal:[0,0,1],hinge:[0,1,0],color:hexColor(colors[Math.floor(seeded(seed+7)*colors.length)]),delay:when+seeded(seed+11)*.16,type,scale:size*(.06+seeded(seed+13)*.025),uv:[0,0,1,1]});seed++}}
 pushPath(guides.stem,120,0,t=>1+t*5.8,.9,PALETTE.stem)
 guides.leaves.forEach((p,i)=>pushPath(p,35,1,t=>5.8+i*.45+t*1.2,.92,PALETTE.leaf))
 guides.sepals.forEach((p,i)=>pushPath(p,16,2,8.5+i*.12,.85,PALETTE.sepal))
 guides.petals.forEach(p=>pushPath(p.points,46,3,t=>p.delay+t*1.9,.95,PALETTE.petal))
 guides.domes.forEach((p,i)=>pushPath(p,48,4,16.2+i,.82,PALETTE.centre))
 return instances
}