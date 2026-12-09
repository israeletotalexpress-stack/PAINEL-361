const COLORS=['#54a8ff','#f2bd58','#ff5b6b','#4fc39a'];
const LABELS=['Correios','Mercado Livre','Total Express','Outros'];
const G1=['correios','mercado','totalexp','outros'];
const G2=['g2c0','g2c1','g2c2','g2c3'];
const ids=['painelDate','inicioPedidos','inicioPecas','expPedidos','expPecas','finalPedidos','finalPecas','backlogDate','backPedidos','backPecas','cancelados','comCorte','barrado',...G1,'g2title',...G2];
const defaults={painelDate:'27/11/2026',inicioPedidos:210,inicioPecas:241,expPedidos:312,expPecas:370,finalPedidos:331,finalPecas:369,backlogDate:'26/11/2026',backPedidos:0,backPecas:0,cancelados:0,comCorte:0,barrado:0,correios:107,mercado:5,totalexp:84,outros:2,g2title:'FLUXO DE SAÍDA MENSAL • NOVEMBRO/2026',g2c0:2780,g2c1:130,g2c2:1900,g2c3:62};
const el=id=>document.getElementById(id);
const fmt=n=>Math.round(n).toLocaleString('pt-BR');
function getVal(id){return Math.max(0,Number(el(id).value)||0)}
G2.forEach(id=>el(id).value=defaults[id]);

function drawChart(){
 const vals=G1.map(getVal), max=Math.max(1,...vals);
 el('totalTransporte').value=vals.reduce((a,b)=>a+b,0);
 let s='<line x1="92" y1="8" x2="92" y2="160" stroke="#ffffff33"/>';
 vals.forEach((v,i)=>{
   const y=12+i*38, w=v/max*165;
   s+=`<text x="0" y="${y+13}" fill="#e9f0ff" font-size="10" font-weight="700">${LABELS[i]}</text>`;
   s+=`<rect x="94" y="${y}" width="165" height="19" rx="5" fill="#ffffff12"/>`;
   if(v>0)s+=`<rect x="94" y="${y}" width="${w}" height="19" rx="5" fill="${COLORS[i]}"/>`;
   s+=`<text x="267" y="${y+14}" fill="#ffffff" font-size="11" font-weight="700">${v}</text>`;
 });
 el('transportChart').innerHTML=s;
}

function drawChart2(){
 const vals=G2.map(getVal), total=vals.reduce((a,b)=>a+b,0), mx=Math.max(1,...vals);
 el('g2total').value=total;
 el('kMedia').textContent=fmt(total/4);
 const mi=vals.indexOf(Math.max(...vals));
 el('kPico').innerHTML=total>0?`${LABELS[mi]} <small>${fmt(vals[mi])} • ${(vals[mi]/total*100).toFixed(1).replace('.',',')}%</small>`:'–';
 const x0=120,x1=520,bh=26,gap=26,y0=18;
 let s='';
 for(let k=0;k<=4;k++){
   const x=x0+(x1-x0)*k/4;
   s+=`<line x1="${x}" y1="${y0-8}" x2="${x}" y2="${y0+4*(bh+gap)-gap+8}" stroke="#ffffff${k?'14':'44'}"/>`;
   s+=`<text x="${x}" y="${y0+4*(bh+gap)-gap+24}" text-anchor="middle" fill="#8fa6cc" font-size="10">${fmt(mx*k/4)}</text>`;
 }
 vals.forEach((v,i)=>{
   const y=y0+i*(bh+gap), w=v/mx*(x1-x0), top=(i===mi&&total>0);
   const pct=total?(v/total*100).toFixed(1).replace('.',','):'0,0';
   s+=`<text x="${x0-12}" y="${y+bh/2+4}" text-anchor="end" fill="#dce7fb" font-size="12" font-weight="600">${LABELS[i]}</text>`;
   if(v>0)s+=`<rect x="${x0}" y="${y}" width="${w}" height="${bh}" rx="2" fill="${top?'#4ea1ff':'#6f87ab'}"><title>${LABELS[i]}: ${fmt(v)}</title></rect>`;
   s+=`<text x="${x0+w+8}" y="${y+bh/2+4}" fill="#fff" font-size="12" font-weight="700">${fmt(v)} <tspan fill="#8fa6cc" font-weight="500" font-size="11">• ${pct}%</tspan></text>`;
 });
 el('chart2').innerHTML=s;
}

function save(){
 const data={};ids.forEach(id=>data[id]=el(id).value);
 try{localStorage.setItem('total-fulfillment-361-dashboard-v4',JSON.stringify(data))}catch(e){}
 drawChart();drawChart2();
}
ids.forEach(id=>el(id).addEventListener('input',save));
try{
 const saved=JSON.parse(localStorage.getItem('total-fulfillment-361-dashboard-v4')||'null');
 if(saved)ids.forEach(id=>{if(saved[id]!==undefined)el(id).value=saved[id]});
}catch(e){}
function resetPanel(){
 if(!confirm('Restaurar os valores originais?'))return;
 ids.forEach(id=>el(id).value=defaults[id]);
 save();
}
drawChart();drawChart2();