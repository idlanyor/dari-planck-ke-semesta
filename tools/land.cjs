const t=require('topojson-client'),w=require('world-atlas/land-110m.json');
const g=t.feature(w,w.objects.land);const out=[];
for(const f of (g.features||[g])){const c=f.geometry;for(const p of (c.type=='Polygon'?[c.coordinates]:c.coordinates)){const r=[];for(const [x,y] of p[0]){const a=Math.round(x*2)/2,b=Math.round(y*2)/2;const n=r.length;if(!n||r[n-2]!==a||r[n-1]!==b)r.push(a,b)}if(r.length>=8)out.push(r)}}
require('fs').writeFileSync('land.json',JSON.stringify(out));console.log(out.length,JSON.stringify(out).length)
