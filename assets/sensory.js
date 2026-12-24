'use strict';
function sensory(a){
const mode=$('sensMode').value, min=+$('sensMin').value, k=+$('sensK').value;
const tag=(r,key,prefix)=>[...new Set(clean(r[key]).toLowerCase().split(',').map(s=>s.trim()).filter(Boolean))].map(s=>prefix+s);
const keys=mode==='both'?[['Flavor-Fields','F: '],['Texture-Fields','T: ']]:mode==='flavor'?[['Flavor-Fields','F: ']]:[['Texture-Fields','T: ']];
let rows=a.filter(r=>keys.every(([key])=>clean(r[key]))).map(r=>({r,t:new Set(keys.flatMap(([key,p])=>tag(r,key,p)))}));
let vocab=[...new Set(rows.flatMap(o=>[...o.t]))].filter(t=>rows.filter(o=>o.t.has(t)).length>=min && rows.some(o=>!o.t.has(t))).sort();
rows=rows.filter(o=>vocab.some(t=>o.t.has(t)));let n=rows.length,m=vocab.length;
const ids=['sensPca'];
if(n<3||m<2){ids.forEach(id=>plot(id,[],{title:'Insufficient descriptor data'}));$('sensStats').textContent='Too few eligible tastings or tags for PCA and clustering.';$('sensSummary').innerHTML='';}else{
let X=rows.map(o=>vocab.map(t=>+o.t.has(t))), means=vocab.map((_,j)=>X.reduce((s,r)=>s+r[j],0)/n), Z=X.map(r=>r.map((v,j)=>v-means[j]));
let C=vocab.map((_,i)=>vocab.map((_,j)=>Z.reduce((s,r)=>s+r[i]*r[j],0)/(n-1))), total=C.reduce((s,r,i)=>s+r[i],0);
// Symmetric Jacobi eigendecomposition, deterministic, descending eigenvalues.
let V=C.map((r,i)=>r.map((_,j)=>+(i===j)));for(let step=0;step<100*m*m;step++){let p=0,q=1,b=0;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(Math.abs(C[i][j])>b){b=Math.abs(C[i][j]);p=i;q=j}if(b<1e-10)break;let theta=.5*Math.atan2(2*C[p][q],C[q][q]-C[p][p]),c=Math.cos(theta),s=Math.sin(theta),pp=C[p][p],qq=C[q][q],pq=C[p][q];for(let i=0;i<m;i++)if(i!==p&&i!==q){let u=C[i][p],v=C[i][q];C[i][p]=C[p][i]=c*u-s*v;C[i][q]=C[q][i]=s*u+c*v}C[p][p]=c*c*pp-2*s*c*pq+s*s*qq;C[q][q]=s*s*pp+2*s*c*pq+c*c*qq;C[p][q]=C[q][p]=0;for(let i=0;i<m;i++){let u=V[i][p],v=V[i][q];V[i][p]=c*u-s*v;V[i][q]=s*u+c*v}}
let eig=V.map((_,j)=>j).sort((i,j)=>C[j][j]-C[i][i]), vec=eig.slice(0,2).map(j=>V.map(r=>r[j])), scores=Z.map(r=>vec.map(v=>r.reduce((s,x,j)=>s+x*v[j],0))), pct=eig.slice(0,2).map(j=>(100*C[j][j]/total).toFixed(1));
let D=X.map((r,i)=>X.map((t,j)=>{let u=0,d=0;for(let l=0;l<m;l++){u+=r[l]||t[l];d+=r[l]!==t[l]}return u?d/u:0}));
let groups=X.map((_,i)=>({members:[i],h:0})), cut=null, K=Math.min(k,n);while(groups.length>1){if(groups.length===K)cut=groups.map(g=>g.members.slice());let best=Infinity,bi=0,bj=1;for(let i=0;i<groups.length;i++)for(let j=i+1;j<groups.length;j++){let d=0;for(let x of groups[i].members)for(let y of groups[j].members)d+=D[x][y];d/=groups[i].members.length*groups[j].members.length;if(d<best){best=d;bi=i;bj=j}}let l=groups[bi],r=groups[bj],node={members:l.members.concat(r.members),h:best,l,r};groups.splice(bj,1);groups.splice(bi,1,node)}
let root=groups[0];cut=cut||[root.members];let order=root.members, cl=Array(n);cut.sort((a,b)=>order.indexOf(a[0])-order.indexOf(b[0])).forEach((g,j)=>g.forEach(i=>cl[i]=j));
let names=rows.map((o,i)=>esc(o.r.name)+' · '+(o.r.rating??'unrated')+' (#'+(data.indexOf(o.r)+1)+')');let palette=['#456c76','#ae7346','#70834d','#8c6e9a','#b54e5c','#607b98'];
plot('sensPca',cut.map((g,j)=>({type:'scatter',mode:'markers',name:'Cluster '+(j+1),x:g.map(i=>scores[i][0]),y:g.map(i=>scores[i][1]),text:g.map(i=>names[i]),hovertemplate:'%{text}<br>PC1 %{x:.2f}<br>PC2 %{y:.2f}<extra></extra>',marker:{color:palette[j],size:g.map(i=>rows[i].r.rating==null?8:6+rows[i].r.rating),opacity:.8}})),{title:'PCA · tasting scores',xaxis:{title:'PC1 ('+pct[0]+'%)'},yaxis:{title:'PC2 ('+pct[1]+'%)'}});
$('sensStats').textContent=`${n} of ${a.length} selected tastings; ${m} retained descriptors; PC1 + PC2 explain ${(Number(pct[0])+Number(pct[1])).toFixed(1)}% of variance. ${cut.length} clusters. Marker size indicates rating (unrated = small).`;
$('sensSummary').innerHTML='<table><thead><tr><th>Cluster</th><th>n</th><th>Mean rating (rated n)</th><th>Most prevalent tags</th></tr></thead><tbody>'+cut.map((g,j)=>{let ratings=g.map(i=>rows[i].r.rating).filter(v=>v!==null),top=vocab.map((t,l)=>[t,g.reduce((s,i)=>s+X[i][l],0)/g.length]).sort((a,b)=>b[1]-a[1]).slice(0,6);return `<tr><td>Cluster ${j+1}</td><td>${g.length}</td><td>${ratings.length?(ratings.reduce((s,v)=>s+v,0)/ratings.length).toFixed(2):'—'} (${ratings.length})</td><td>${top.map(([t,v])=>esc(t)+' '+Math.round(v*100)+'%').join(' · ')}</td></tr>`}).join('')+'</tbody></table>';
}
let F=a.filter(r=>clean(r['Flavor-Fields'])).map(r=>new Set(tag(r,'Flavor-Fields',''))), N=F.length, T=[...new Set(F.flatMap(s=>[...s]))].filter(t=>F.filter(s=>s.has(t)).length>=min).sort(), counts=T.map(t=>F.filter(s=>s.has(t)).length), E=[], H=T.map((t,i)=>T.map((u,j)=>{let c=F.filter(s=>s.has(t)&&s.has(u)).length, lift=N*c/(counts[i]*counts[j]);if(i<j&&c>=+$('netMin').value&&lift>=+$('netLift').value)E.push({i,j,c,lift});return i===j?null:lift}));
$('sensEdges').innerHTML='<table><thead><tr><th>Flavor pair</th><th>Joint tastings</th><th>Lift</th></tr></thead><tbody>'+E.sort((a,b)=>b.lift-a.lift).map(e=>`<tr><td>${esc(T[e.i])} + ${esc(T[e.j])}</td><td>${e.c}</td><td>${e.lift.toFixed(2)}</td></tr>`).join('')+'</tbody></table>';
}
selectOptions($('country'),countries,'All countries');
function updateSensory(){sensory(data.filter(r=>!$('country').value||r.country===$('country').value));}
for(const id of ['country','sensMode','sensMin','sensK','netMin','netLift'])$(id).addEventListener('change',updateSensory);updateSensory();
