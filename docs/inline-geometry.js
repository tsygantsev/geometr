/* Чертежи для хода объяснения: каждый кадр показывает конкретный факт из соседнего абзаца. */
const Ink={purple:'#7c5ccb',green:'#399274',orange:'#c58b3e',blue:'#517eaf',muted:'#cfc1df'};
const svgEscape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function drawing(){
 let body='',points={};const G=Geo;
 return {
  p(name,x,y){points[name]={x,y};return points[name]},
  get points(){return points},
  line(a,b,color=Ink.purple,dash='',width=2.4){body+=G.line(typeof a==='string'?points[a]:a,typeof b==='string'?points[b]:b,color,dash,width);},
  polygon(names,fill='#ece4f8',stroke='#aa90c6'){body+=G.polygon(names.map(n=>typeof n==='string'?points[n]:n),fill,stroke);},
  mark(a,b,count=1,color=Ink.purple){body+=TeachDraw.marks(points[a],points[b],count,color);},
  angle(a,o,b,label='',color='#dceadf',radius=31){body+=G.wedge(points[a],points[o],points[b],radius,color,svgEscape(label));},
  right(o,a,b){body+=G.right(points[o],points[a],points[b]);},
  text(x,y,text,color='#765c8b',size=17){body+=G.text({x,y},svgEscape(text),color,size);},
  circle(x,y,r,color='#b398cb',fill='#f8f3fd',dash=''){body+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" fill-opacity=".45" stroke="${color}" stroke-width="2" ${dash?`stroke-dasharray="${dash}"`:''}/>`;},
  arc(o,r,start,end,color=Ink.orange){const a={x:o.x+r*Math.cos(start),y:o.y+r*Math.sin(start)},b={x:o.x+r*Math.cos(end),y:o.y+r*Math.sin(end)},delta=end-start;body+=`<path d="M ${a.x} ${a.y} A ${r} ${r} 0 ${Math.abs(delta)>Math.PI?1:0} ${delta>0?1:0} ${b.x} ${b.y}" fill="none" stroke="${color}" stroke-width="4"/>`;},
  label(name,dx=0,dy=-17){body+=G.point(points[name],name,false,'',{x:dx,y:dy});},
  labels(names=Object.keys(points),offsets={}){names.forEach(n=>{const v=offsets[n]||{x:0,y:points[n].y>235?24:-17};body+=G.point(points[n],n,false,'',v);});},
  raw(svg){body+=svg;},
  result(){return TeachDraw.svg(body,'Чертёж к шагу объяснения');}
 };
}
function triangleDrawing(iso=false){const d=drawing();if(iso){d.p('A',320,55);d.p('B',155,265);d.p('C',485,265);d.p('M',320,265);}else{d.p('A',110,270);d.p('B',520,270);d.p('C',365,65);}d.polygon(['A','B','C']);return d;}

const InlineDraw={
 scene(kind,opts={}){
  const G=Geo,d=drawing(),v=opts.stage||0;
  if(kind==='objects'){
   [['P',105,65],['A',65,160],['B',235,160],['O',365,160],['C',550,160],['K',100,280],['L',520,280]].forEach(([n,x,y])=>d.p(n,x,y));
   d.label('P');d.text(190,70,'Точка: положение',Ink.purple,16);
   d.line('A','B');d.label('A');d.label('B');d.text(150,208,'Отрезок AB: два конца',Ink.purple,15);
   d.line('O',{x:590,y:160});d.line({x:578,y:154},{x:590,y:160});d.line({x:578,y:166},{x:590,y:160});d.label('O');d.label('C');d.text(470,208,'Луч OC: одно начало',Ink.purple,15);
   d.line({x:50,y:280},{x:590,y:280});d.label('K');d.label('L');d.text(320,325,'Прямая KL продолжается в обе стороны',Ink.purple,16);
  }else if(kind==='given-marks'){
   const t=triangleDrawing(true);t.mark('A','B',1);t.mark('A','C',1);t.line('A','M',Ink.green,'5 4');t.right('M','A','C');t.labels(['A','B','C','M']);t.text(320,325,'AB = AC · AM ⟂ BC',Ink.green);return t.result();
  }else if(kind==='angle-names'||kind==='bisector'){
   d.p('O',150,260);d.p('A',530,260);d.p('C',340,60);const theta=Math.atan2(-200,190),m={x:150+300*Math.cos(theta/2),y:260+300*Math.sin(theta/2)};d.p('M',m.x,m.y);d.line('O','A');d.line('O','C');d.angle('A','O','C',kind==='angle-names'?'∠AOC':'','#eadcf7',48);
   if(kind==='bisector'){d.line('O','M',Ink.green,'5 4');d.angle('A','O','M','α','#d5e8dc',61);d.angle('M','O','C','α','#d5e8dc',61);d.text(365,320,'∠AOM = ∠MOC',Ink.green);d.labels();}else{d.labels(['O','A','C']);d.text(340,320,'Вершина — средняя буква O',Ink.purple);}
  }else if(kind==='distance'){
   d.p('P',265,60);d.p('H',265,255);d.p('K',515,255);d.line({x:70,y:255},{x:580,y:255});d.line('P','H',Ink.green,'',3.5);d.line('P','K',Ink.muted);d.right('H','P','K');d.labels();d.text(320,320,'PH — расстояние до прямой · PK > PH',Ink.green);
  }else if(kind==='adjacent'||kind==='vertical-proof'){
   d.p('O',320,175);d.p('A',80,175);d.p('B',560,175);d.p('C',445,50);d.p('D',195,300);d.line('A','B');d.line(kind==='adjacent'?'O':'D','C');d.angle('B','O','C','α','#d3e7dc',45);d.angle('C','O','A',kind==='adjacent'?'β':'γ','#ebdbf8',43);
   if(kind==='vertical-proof'){d.angle('A','O','D','β','#d3e7dc',45);d.text(320,333,'α + γ = 180° · β + γ = 180° ⇒ α = β',Ink.purple,16);}else d.text(320,327,'α + β = 180°',Ink.purple,20);d.labels(['A','B','C','O'],{O:{x:17,y:25}});
  }else if(kind==='parallel-pairs'){
   const o1={x:220,y:90},o2={x:355,y:240},u={x:135,y:150},point=(o,dx,dy)=>({x:o.x+dx,y:o.y+dy});
   d.line({x:60,y:90},{x:580,y:90});d.line({x:60,y:240},{x:580,y:240});d.line({x:175,y:40},{x:400,y:290},'#b39bc9');
   const chosen=opts.pair==='corresponding'?[1,5]:opts.pair==='same-side'?[4,6]:[4,5];
   [o1,o2].forEach((o,j)=>{
    const rays=[{x:-135,y:-150},{x:150,y:0},{x:135,y:150},{x:-150,y:0}];
    // Number order: upper left, upper right, lower left, lower right.
    const defs=[[3,0,-43,-18],[0,1,29,-23],[2,3,-31,35],[1,2,42,29]];
    defs.forEach(([a,b,dx,dy],i)=>{const num=i+1+j*4,col=chosen.includes(num)?'#c5e3d3':'#f1ebf7';d.raw(G.wedge(point(o,...Object.values(rays[a])),o,point(o,...Object.values(rays[b])),30,col));d.text(o.x+dx,o.y+dy,String(num),chosen.includes(num)?Ink.green:'#ab98ba',15);});
   });
   d.text(590,95,'a');d.text(590,245,'b');d.text(320,329,opts.pair==='same-side'?'a ∥ b ⇒ ∠4 + ∠6 = 180°':opts.pair==='corresponding'?'a ∥ b ⇒ ∠1 = ∠5':'a ∥ b ⇒ ∠4 = ∠5',Ink.green,17);
  }else if(kind==='angle-sum'){
   const t=triangleDrawing();const p=t.points;
   t.angle('B','A','C','α','#cce5d7',33);t.angle('A','B','C','β','#e1d0f3',33);t.angle('A','C','B','γ','#f1dfbb',33);
   if(v>0){t.p('X',100,p.C.y);t.p('Y',570,p.C.y);t.line('X','Y',Ink.muted,'6 5');t.angle('X','C','A','α','#cce5d7',45);t.angle('B','C','Y','β','#e1d0f3',45);t.text(535,44,'∥ AB',Ink.purple,15);}
   t.labels(['A','B','C']);t.text(320,325,v>1?'α + γ + β = 180°':'Три внутренних угла: α, β, γ',Ink.purple,19);return t.result();
  }else if(kind==='external-angle'){
   d.p('A',120,260);d.p('B',395,260);d.p('C',255,70);d.p('D',570,260);d.polygon(['A','B','C']);d.line('B','D');d.angle('A','B','C','β','#e4d4f3');d.angle('C','B','D','внешний','#cfe5d7',43);d.labels();d.text(320,325,'Внешний при B = ∠A + ∠C = 180° − β',Ink.green,17);
  }else if(kind==='iso-proof'){
   const t=triangleDrawing(true);t.polygon(['A','B','M'],'#eadff7');t.polygon(['A','C','M'],'#dceee4','#8eaf9a');t.line('A','M',Ink.green,'',3);t.mark('A','B',1);t.mark('A','C',1);t.mark('B','M',2,Ink.orange);t.mark('M','C',2,Ink.orange);
   if(v>0){t.angle('A','B','C','α','#d6e9dc');t.angle('A','C','B','α','#d6e9dc');t.angle('B','A','M','β','#e5d6f3',39);t.angle('M','A','C','β','#e5d6f3',39);}
   if(v>1)t.right('M','A','C');t.labels();t.text(320,326,v===0?'AB = AC · BM = CM · AM — общая':v===1?'△ABM = △ACM ⇒ равны соответствующие углы':'AM — медиана, биссектриса и высота',Ink.green,16);return t.result();
  }else if(kind==='one-line'){
   const t=triangleDrawing();const p=t.points;let name,end;
   if(opts.line==='height'){name='H';end={x:p.C.x,y:p.A.y};}
   else if(opts.line==='bisector'){name='L';end=G.mix(p.A,p.B,G.dist(p.C,p.A)/(G.dist(p.C,p.A)+G.dist(p.C,p.B)));}
   else{name='M';end=G.mid(p.A,p.B);}
   t.p(name,end.x,end.y);t.line('C',name,Ink.green,'',3);
   if(name==='H')t.right(name,'C','B');else if(name==='M'){t.mark('A','M',1);t.mark('M','B',1);}else{t.angle('A','C','L','α','#d4e9de',45);t.angle('L','C','B','α','#d4e9de',45);}
   t.labels(['A','B','C',name]);t.text(320,325,name==='H'?'CH ⟂ AB':name==='M'?'AM = MB':'∠ACL = ∠LCB',Ink.green,20);return t.result();
  }else if(kind==='existence'){
   if(opts.flat){d.p('A',90,165);d.p('C',270,165);d.p('B',540,165);d.line('A','C',Ink.green,'',4);d.line('C','B',Ink.orange,'',4);d.text(320,280,'AC + CB = AB: точки на одной прямой',Ink.purple,17);}else{d.p('A',100,260);d.p('B',530,260);d.p('C',300,70);d.polygon(['A','B','C']);d.line('A','C',Ink.green,'',4);d.line('C','B',Ink.orange,'',4);d.text(320,320,'AC + CB > AB: путь через C длиннее',Ink.purple,17);}d.labels();
  }else if(kind==='parallel-triangles'||kind==='diagonal-halves'){
   d.p('A',105,265);d.p('B',445,265);d.p('C',530,75);d.p('D',190,75);const o=G.mid(d.points.A,d.points.C);d.p('O',o.x,o.y);
   d.polygon(['A','B','C'],'#e9dff6');d.polygon(['A','C','D'],'#dcebe2','#91af9d');
   if(kind==='parallel-triangles'){d.line('A','C',Ink.purple,'',3);d.angle('B','A','C','α','#d5e8dc');d.angle('D','C','A','α','#d5e8dc');d.angle('C','A','D','β','#eddbf7',45);d.angle('A','C','B','β','#eddbf7',45);d.labels(['A','B','C','D']);d.text(320,325,'AC — общая · две пары равных углов',Ink.green,17);}
   else{d.line('B','D',Ink.muted,'5 4');d.line('A','O',Ink.purple,'',4);d.line('O','C',Ink.purple,'',4);d.line('B','O',Ink.green,'',4);d.line('O','D',Ink.green,'',4);d.mark('A','O',1);d.mark('O','C',1);d.mark('B','O',2,Ink.green);d.mark('O','D',2,Ink.green);d.labels();d.text(320,325,'AO = OC · BO = OD',Ink.green,20);}
  }else if(kind==='median-ratio'){
   d.p('A',100,270);d.p('B',520,270);d.p('C',350,60);d.p('D',435,165);d.p('E',225,165);d.p('G',970/3,200);d.p('M',310,270);d.polygon(['A','B','C']);d.polygon(['G','A','B'],'#e6daf5');d.polygon(['G','D','E'],'#d6eadf','#80a18e');d.line('A','D',Ink.green);d.line('B','E',Ink.green);d.line('D','E',Ink.orange,'',3);if(v>0)d.line('C','M',Ink.purple,'5 4');d.labels(v>0?undefined:['A','B','C','D','E','G'],{G:{x:18,y:3},D:{x:18,y:0},E:{x:-18,y:0}});d.text(320,327,v>0?'Третья медиана проходит через ту же G':'DE ∥ AB · DE = ½ AB ⇒ GD : GA = 1 : 2',Ink.green,16);
  }else if(kind==='double-median'){
   d.p('A',160,255);d.p('B',390,265);d.p('C',230,85);d.p('M',310,175);d.p('K',460,95);d.polygon(['A','B','C']);d.line('A','K',Ink.green);d.line('B','K',Ink.muted,'5 4');d.line('C','K',Ink.muted,'5 4');d.mark('A','M',1,Ink.green);d.mark('M','K',1,Ink.green);d.mark('B','M',2);d.mark('M','C',2);d.labels(undefined,{M:{x:18,y:8}});d.text(320,327,'AM = MK · BM = MC ⇒ ABKC — параллелограмм',Ink.green,16);
  }else if(kind==='right-median'){
   d.p('A',185,255);d.p('B',455,255);d.p('C',185,75);d.p('K',455,75);d.p('M',320,165);d.polygon(['A','B','C']);d.line('B','K',Ink.muted,'5 4');d.line('C','K',Ink.muted,'5 4');d.line('A','K',Ink.muted,'5 4');d.line('A','M',Ink.green,'',3);d.right('A','B','C');d.mark('A','M',1,Ink.green);d.mark('B','M',1,Ink.green);d.mark('M','C',1,Ink.green);d.labels(undefined,{M:{x:20,y:5}});d.text(320,327,'AM = BM = CM = ½ BC',Ink.green,20);
  }else if(kind==='thirty-proof'){
   const h=240/Math.sqrt(3);d.p('A',310,165);d.p('B',550,165);d.p('C',310,165-h);d.p('C′',310,165+h);d.polygon(['A','B','C']);d.polygon(['A','B','C′'],'#dcebe2','#91af9d');d.right('A','B','C');d.angle('A','B','C','30°','#e4d6f3',49);d.angle('C′','B','A','30°','#d5e8dc',49);d.mark('A','C',1);d.mark('A','C′',1);d.labels(undefined,{A:{x:-20,y:5},B:{x:19,y:5},C:{x:0,y:3},'C′':{x:0,y:24}});d.text(135,160,'BC = CC′',Ink.green,18);d.text(135,195,'AC = ½ BC',Ink.green,18);
  }else if(kind==='trig-sides'){
   d.p('A',165,265);d.p('B',495,265);d.p('C',165,65);d.polygon(['A','B','C']);d.line('A','C',Ink.green,'',4);d.line('A','B',Ink.purple,'',4);d.line('B','C',Ink.orange,'',4);d.right('A','B','C');d.angle('A',opts.otherAngle?'C':'B',opts.otherAngle?'B':'C','α','#d8e8de',38);d.text(130,170,opts.otherAngle?'b':'a',Ink.green,22);d.text(330,296,opts.otherAngle?'a':'b',Ink.purple,22);d.text(350,145,'c',Ink.orange,22);d.labels(['A','B','C']);d.text(320,332,opts.ratio==='sin'?'sin α = a / c':opts.ratio==='cos'?'cos α = b / c':opts.ratio==='tan'?'tg α = a / b':'a — противолежащий · b — прилежащий · c — гипотенуза',Ink.purple,opts.ratio?21:14);
  }else if(kind==='height-model'){
   d.p('O',120,225);d.p('H',505,225);d.p('B',505,285);d.p('T',505,55);d.line({x:65,y:285},{x:570,y:285},Ink.muted);d.line('B','T',Ink.purple,'',4);d.line('O','T',Ink.orange);d.line('O','H',Ink.green,'5 4');d.line('O',{x:120,y:285},Ink.muted);d.right('H','O','T');d.angle('H','O','T','α','#e6d9f3',41);d.labels(['O','B','H','T'],{H:{x:19,y:5},B:{x:0,y:24}});d.text(530,150,'h',Ink.green,20);d.text(535,265,'h₀',Ink.purple,20);d.text(315,252,'d',Ink.green,20);d.text(315,330,'Высота объекта H = h + h₀',Ink.purple,19);
  }else if(kind==='central-angle'||kind==='tangent-chord'||kind==='chord-proof'||kind==='two-tangent-angles'||kind==='circles-triangle'){
   const o={x:320,y:165},r=108,at=deg=>({x:320+r*Math.cos(deg*Math.PI/180),y:165+r*Math.sin(deg*Math.PI/180)});
   if(kind==='central-angle'){d.circle(o.x,o.y,r);d.p('O',o.x,o.y);let a=at(205),b=at(335);d.p('A',a.x,a.y);d.p('B',b.x,b.y);d.line('O','A');d.line('O','B');d.arc(o,r,205*Math.PI/180,335*Math.PI/180,Ink.green);d.angle('A','O','B','130°','#d4e8db',37);d.labels();d.text(320,325,'Выделенная дуга AB тоже равна 130°',Ink.green,18);}
   if(kind==='tangent-chord'){d.circle(o.x,o.y,r);d.p('O',o.x,o.y);d.p('T',o.x+r,o.y);let a=at(210);d.p('A',a.x,a.y);d.p('X',o.x+r,30);d.line('T','X',Ink.green);d.line('O','T',Ink.muted,'5 4');d.line('O','A',Ink.muted,'5 4');d.line('A','T',Ink.purple,'',3);d.right('T','O','X');d.angle('A','T','X','α','#d8e9df',40);d.arc(o,r,210*Math.PI/180,2*Math.PI,Ink.orange);d.labels(['O','T','A']);d.text(320,325,'α = ½ меры выделенной дуги AT',Ink.green,18);}
   if(kind==='chord-proof'){d.circle(o.x,o.y,r);for(const [n,a]of [['A',215],['B',325],['C',55],['D',150]]){const p=at(a);d.p(n,p.x,p.y);}const p=G.intersect(d.points.A,d.points.C,d.points.B,d.points.D);d.p('P',p.x,p.y);d.polygon(['P','B','C'],'#f1e4c8','#c1a36c');d.line('A','C');d.line('B','D');d.line('B','C',Ink.orange,'',3);d.angle('A','P','B','α','#d4e8dc',24);d.angle('P','B','C','β','#e4d5f3',27);d.angle('P','C','B','γ','#f1e3bf',27);d.labels(undefined,{P:{x:-22,y:0},B:{x:20,y:-10},C:{x:20,y:20}});d.text(320,325,'α — внешний для △PBC ⇒ α = β + γ',Ink.green,18);}
   if(kind==='two-tangent-angles'){const po={x:550,y:165},dx=230,x=r*r/dx,y=r*Math.sqrt(dx*dx-r*r)/dx;d.circle(o.x,o.y,r);d.p('O',320,165);d.p('P',550,165);d.p('A',320+x,165-y);d.p('B',320+x,165+y);d.line('P','A');d.line('P','B');d.line('O','A',Ink.green);d.line('O','B',Ink.green);d.right('A','O','P');d.right('B','O','P');d.angle('A','P','B','α','#dfd0f0',36);d.angle('A','O','B','β','#cde5d7',34);d.labels(undefined,{O:{x:-18,y:0},P:{x:20,y:0},B:{x:0,y:23}});d.text(320,325,'α + β + 90° + 90° = 360° ⇒ α + β = 180°',Ink.green,16);}
   if(kind==='circles-triangle'){const a={x:225,y:205},b={x:425,y:205},ra=135,rb=100,dist=200,x=(dist*dist+ra*ra-rb*rb)/(2*dist),y=Math.sqrt(ra*ra-x*x);d.circle(a.x,a.y,ra);d.circle(b.x,b.y,rb,Ink.green,'#edf5ef');d.p('O₁',a.x,a.y);d.p('O₂',b.x,b.y);d.p('P',a.x+x,a.y-y);d.polygon(['O₁','O₂','P'],'#e4d7f1');d.labels();d.text(245,125,'R',Ink.purple,20);d.text(405,130,'r',Ink.green,20);d.text(325,234,'d',Ink.orange,20);d.text(320,328,'|R − r| < d < R + r',Ink.purple,20);}
  }else if(kind==='concentric'){
   d.circle(165,160,105);d.circle(165,160,60,Ink.green,'none');d.p('O',165,160);d.label('O');d.text(165,312,'Разные радиусы: 0 общих точек',Ink.purple,15);d.circle(470,160,105);d.circle(470,160,105,Ink.green,'none','6 5');d.p('O′',470,160);d.label('O′');d.text(470,312,'Равные радиусы: окружности совпали',Ink.green,15);
  }else if(kind==='grid-area'||kind==='scale-grid'||kind==='equal-area'){
   const rect=(x,y,w,h,unit,fill)=>{d.polygon([{x,y},{x:x+w*unit,y},{x:x+w*unit,y:y+h*unit},{x,y:y+h*unit}],fill);for(let i=1;i<w;i++)d.line({x:x+i*unit,y},{x:x+i*unit,y:y+h*unit},'#c8b6d9','',1);for(let i=1;i<h;i++)d.line({x,y:y+i*unit},{x:x+w*unit,y:y+i*unit},'#c8b6d9','',1);};
   if(kind==='scale-grid'){rect(65,125,3,2,32,'#e8dcf5');rect(310,60,6,4,32,'#dcebe2');d.text(110,255,'3 · 2 = 6',Ink.purple,19);d.text(406,255,'6 · 4 = 24',Ink.green,19);d.text(320,325,'Длины × 2 · площадь × 4',Ink.green,21);}
   else if(kind==='equal-area'){rect(75,50,2,6,32,'#e8dcf5');rect(325,82,3,4,32,'#dcebe2');d.text(125,285,'2 · 6 = 12',Ink.purple,19);d.text(375,285,'3 · 4 = 12',Ink.green,19);d.text(320,330,'Площади равны, отношения сторон различны',Ink.purple,17);}
   else{rect(160,55,5,4,48,'#e8dcf5');d.line({x:160,y:55},{x:400,y:247},Ink.green,'',3);d.text(320,308,'5 · 4 = 20 клеток · треугольник занимает половину',Ink.green,17);}
  }else if(kind==='axis-symmetry'){
   d.p('P',150,105);d.p('P′',490,105);d.p('M',320,105);d.line({x:320,y:35},{x:320,y:290},Ink.green,'5 4');d.line('P','P′',Ink.muted);d.mark('P','M',1);d.mark('M','P′',1);/* A point on the axis supplies the perpendicular direction. */d.p('X',320,45);d.right('M','X','P′');d.labels(['P','P′','M']);d.text(320,325,'Ось — серединный перпендикуляр PP′',Ink.green,18);
  }else if(kind==='central-symmetry'){
   d.p('P',115,65);d.p('P′',525,265);d.p('O',320,165);d.p('Q',175,260);d.p('Q′',465,70);d.line('P','P′',Ink.purple);d.line('Q','Q′',Ink.green);d.mark('P','O',1);d.mark('O','P′',1);d.mark('Q','O',2,Ink.green);d.mark('O','Q′',2,Ink.green);d.labels(undefined,{O:{x:20,y:0}});d.text(320,325,'O — середина PP′ и QQ′',Ink.green,20);
  }else if(kind==='bisector-distance'){
   d.p('O',80,165);d.p('P',360,165);d.p('A',530,35);d.p('B',530,295);const foot=(p,a,b)=>{let dx=b.x-a.x,dy=b.y-a.y,t=((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy);return {x:a.x+t*dx,y:a.y+t*dy}};let h=foot(d.points.P,d.points.O,d.points.A),k=foot(d.points.P,d.points.O,d.points.B);d.p('H',h.x,h.y);d.p('K',k.x,k.y);d.line('O','A');d.line('O','B');d.line('O','P',Ink.muted,'5 4');d.line('P','H',Ink.green,'',3);d.line('P','K',Ink.green,'',3);d.right('H','P','A');d.right('K','P','B');d.mark('P','H',1,Ink.green);d.mark('P','K',1,Ink.green);d.labels(['O','A','B','P','H','K'],{P:{x:20,y:0},H:{x:5,y:-18},K:{x:5,y:25}});d.text(320,332,'PH = PK: расстояния измерены по перпендикулярам',Ink.green,16);
  }else if(kind==='rectangle-proof'){
   d.p('A',115,265);d.p('B',525,265);d.p('C',525,75);d.p('D',115,75);d.polygon(['A','B','C'],'#e6daf4');d.polygon(['B','A','D'],'#dcebe2','#94b29d');d.line('A','C',Ink.orange,'',3);d.line('B','D',Ink.orange,'',3);d.mark('A','D',1,Ink.green);d.mark('B','C',1,Ink.green);d.line('A','B',Ink.purple,'',4);d.right('A','B','D');d.right('B','A','C');d.labels();d.text(320,327,'△ABC = △BAD ⇒ AC = BD',Ink.orange,19);
  }else if(kind==='rhombus-proof'){
   d.p('A',95,165);d.p('B',320,280);d.p('C',545,165);d.p('D',320,50);d.p('O',320,165);d.polygon(['A','B','O'],'#e7daf4');d.polygon(['C','B','O'],'#d8eade','#93ae9d');d.line('A','D');d.line('D','C');d.line('D','B',Ink.muted,'5 4');d.mark('A','B',1);d.mark('B','C',1);d.mark('A','O',2,Ink.orange);d.mark('O','C',2,Ink.orange);d.line('B','O',Ink.green,'',3);d.right('O','A','B');d.labels(undefined,{O:{x:17,y:-10}});d.text(320,330,'△AOB = △COB ⇒ равные смежные углы — по 90°',Ink.green,16);
  }else if(kind==='right-roles'){
   return TeachDraw.scene('right',{alpha:true,angles:[null,'α','β'],sides:{AC:'катет',AB:'катет',BC:'гипотенуза'}});
  }else if(kind==='fortyfive'){
   return TeachDraw.scene('right',{angles:[null,'45°','45°'],sides:{AB:'1',AC:'1',BC:'√2'}});
  }else if(kind==='sixty-values'){
   const a={x:320,y:265-130*Math.sqrt(3)},b={x:190,y:265},c={x:450,y:265},m={x:320,y:265};d.polygon([a,b,c]);d.line(a,m,Ink.green,'',3);d.raw(G.right(m,a,c));[[a,'A'],[b,'B'],[c,'C'],[m,'M']].forEach(([p,n])=>d.raw(G.point(p,n,false,'',{x:n==='M'?17:0,y:p.y>240?24:-17})));d.text(230,150,'2',Ink.purple,20);d.text(410,150,'2',Ink.purple,20);d.text(255,303,'1',Ink.orange,20);d.text(385,303,'1',Ink.orange,20);d.text(347,165,'√3',Ink.green,21);d.raw(G.wedge(b,a,m,40,'#e5d5f2','30°'));d.raw(G.wedge(a,b,c,30,'#d5e9dd','60°'));return d.result();
  }else{
   if(typeof ExtraInlineDraw!=='undefined'&&ExtraInlineDraw.kinds.has(kind))return ExtraInlineDraw.scene(kind,opts);return TeachDraw.scene(kind,opts);
  }
  return d.result();
 },
 figure(spec){
  if(spec.kind==='reasoning')return `<figure class="reasoning-visual" data-inline-kind="reasoning"><div class="reasoning-cells">${spec.cells.map(cell=>`<div>${cell.map(line=>`<span>${svgEscape(line)}</span>`).join('')}</div>`).join('')}</div><figcaption>${svgEscape(spec.caption)}</figcaption></figure>`;
  return `<figure class="teaching-figure inline-figure" data-inline-kind="${svgEscape(spec.kind)}">${this.scene(spec.kind,spec.opts||{})}<figcaption>${svgEscape(spec.caption)}</figcaption></figure>`;
 }
};
