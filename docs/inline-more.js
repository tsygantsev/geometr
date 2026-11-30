const ExtraInlineDraw={
 kinds:new Set(['angle-types','center-positions','different-centers','similar-criteria','right-equality','common-tangents','quad-criteria','square-properties','trapezoid-axis','parallelogram-center','right-similar','tangential-parts','line-circle','cyclic-rectangle','cyclic-trapezoid','angle-construction']),
 scene(kind,opts={}){
 const d=drawing(),G=Geo;
 if(kind==='angle-types'){
  const cases=[[85,105,45,'Острый'],[395,105,90,'Прямой'],[110,255,125,'Тупой'],[425,255,180,'Развёрнутый']];
  cases.forEach(([x,y,deg,name])=>{const a={x:x+90,y},b={x:x+90*Math.cos(deg*Math.PI/180),y:y-90*Math.sin(deg*Math.PI/180)},o={x,y};d.line(o,a);d.line(o,b);d.raw(G.wedge(a,o,b,30,'#d4e8dd',deg+'°'));d.text(x+20,y+57,name,Ink.purple,16);});
 }else if(kind==='center-positions'){
  [0,1,2].forEach(i=>{let x=110+i*210,a={x:x-65,y:185},b={x:x+65,y:185},c=i===0?{x,y:75}:i===1?{x:x-65,y:55}:{x:x+20,y:155},o=G.circum(a,b,c),r=G.dist(o,a);d.circle(o.x,o.y,r,'#b9a2cd','none');d.polygon([a,b,c]);d.raw(G.point(o,'O',false,'',{x:12,y:13}));d.text(x,333,['Остроугольный: внутри','Прямоугольный: на стороне','Тупоугольный: снаружи'][i],Ink.purple,13);});
 }else if(kind==='different-centers'){
  const a={x:105,y:270},b={x:530,y:270},c={x:300,y:55},per=G.dist(a,b)+G.dist(a,c)+G.dist(b,c),o=G.circum(a,b,c),i={x:(G.dist(b,c)*a.x+G.dist(a,c)*b.x+G.dist(a,b)*c.x)/per,y:(G.dist(b,c)*a.y+G.dist(a,c)*b.y+G.dist(a,b)*c.y)/per},g={x:(a.x+b.x+c.x)/3,y:(a.y+b.y+c.y)/3},h={x:c.x,y:a.y-(c.x-a.x)*(b.x-c.x)/(a.y-c.y)};d.polygon([a,b,c]);[[a,'A',0,24],[b,'B',0,24],[c,'C',0,-18],[o,'O',18,10],[i,'I',-19,0],[g,'G',18,15],[h,'H',20,-5]].forEach(([p,n,dx,dy])=>d.raw(G.point(p,n,false,'',{x:dx,y:dy})));d.text(320,328,'O — окружность около · I — внутри · G — медианы · H — высоты',Ink.purple,14);
 }else if(kind==='similar-criteria'||kind==='right-equality'||kind==='right-similar'){
  const right=kind!=='similar-criteria',k=kind==='right-similar'?1.5:kind==='right-equality'?1:1.5;
  const one=right?[{x:65,y:250},{x:215,y:250},{x:65,y:120}]:[{x:65,y:250},{x:205,y:250},{x:105,y:120}],two=one.map(p=>({x:335+(p.x-65)*k,y:250+(p.y-250)*k}));
  d.polygon(one);d.polygon(two,'#dcece2','#89a794');
  [one,two].forEach((pts,j)=>{
   const names=j?['D','E','F']:['A','B','C'];pts.forEach((p,i)=>d.raw(G.point(p,names[i],false,'',{x:i===0?-12:i===1?12:0,y:i<2?24:-17})));
   if(right)d.raw(G.right(pts[0],pts[1],pts[2]));
   const c=opts.case||'angles';
   if(kind==='right-similar'||c==='angles'||c==='leg-angle'||c==='hyp-angle'){d.raw(G.wedge(pts[0],pts[1],pts[2],29,'#d4e9dd','α'));if(!right)d.raw(G.wedge(pts[1],pts[0],pts[2],29,'#eadbf6','β'));}
   if(kind==='similar-criteria'&&c!=='angles'){
    const side=(a,b,label,col)=>{d.raw(G.line(pts[a],pts[b],col,'',3));let m=G.mid(pts[a],pts[b]);d.text(m.x+(a===0&&b===2?-18:0),m.y+(a===0&&b===1?25:-10),label,col,18)};
    side(0,1,j?'ka':'a',Ink.purple);side(0,2,j?'kb':'b',Ink.green);if(c==='sss')side(1,2,j?'kc':'c',Ink.orange);else d.raw(G.wedge(pts[1],pts[0],pts[2],30,'#f1e1c1','α'));
   }
   if(kind==='right-equality'){
    const side=(a,b,count,col)=>{d.raw(G.line(pts[a],pts[b],col,'',3));d.raw(TeachDraw.marks(pts[a],pts[b],count,col));};
    if(c==='legs'){side(0,1,1,Ink.purple);side(0,2,2,Ink.green);}
    if(c==='sss'){side(0,1,1,Ink.purple);side(0,2,2,Ink.green);side(1,2,3,Ink.orange);}
    if(c==='hyp-leg'){side(1,2,1,Ink.purple);side(0,1,2,Ink.green);}
    if(c==='leg-angle')side(0,1,1,Ink.purple);
    if(c==='hyp-angle')side(1,2,1,Ink.purple);
   }
  });
  d.text(320,330,kind==='right-equality'?({'legs':'Два катета','hyp-leg':'Гипотенуза и катет','leg-angle':'Катет и соответствующий острый угол','hyp-angle':'Гипотенуза и острый угол','sss':'Три соответствующие стороны'}[opts.case]||'Равные прямоугольные треугольники'):kind==='right-similar'?'Два равных угла ⇒ соответствующие стороны пропорциональны':opts.case==='sas'?'AB : DE = AC : DF · равны углы между ними':opts.case==='sss'?'Все три отношения соответствующих сторон одинаковы':'Две пары равных углов',Ink.green,16);
 }else if(kind==='common-tangents'){
  const distances=[64,44,32,12,8],counts=[4,3,2,1,0],names=['Раздельны','Внешнее касание','Два пересечения','Внутреннее касание','Вложение'];
  distances.forEach((dist,i)=>{const x=i%2?365:70,y=55+Math.floor(i/2)*111,R=28,r=16,a={x,y},b={x:x+dist,y};d.circle(a.x,a.y,R,'#aa8bc4','#efe7f9');d.circle(b.x,b.y,r,Ink.green,'#e8f3eb');let normals=[];
   for(const sign of [1,-1]){const delta=R-sign*r;if(dist<Math.abs(delta))continue;const nx=delta/dist,ny=Math.sqrt(Math.max(0,1-nx*nx));for(const s of ny<1e-8?[1]:[-1,1])normals.push({nx,ny:s*ny,sign});}
   normals.forEach(n=>{const p={x:a.x+R*n.nx,y:a.y+R*n.ny},q={x:b.x+n.sign*r*n.nx,y:b.y+n.sign*r*n.ny},m=G.mid(p,q),len=Math.max(35,G.dist(p,q)/2+12),t={x:-n.ny,y:n.nx};d.line({x:m.x-len*t.x,y:m.y-len*t.y},{x:m.x+len*t.x,y:m.y+len*t.y},'#bd9fc8','',1.4);});
   d.text(x+68,y+46,`${names[i]}: ${counts[i]}`,Ink.purple,14);
  });
 }else if(kind==='quad-criteria'){
  for(let i=0;i<3;i++){const x=35+i*210,a={x,y:215},b={x:x+130,y:215},c={x:x+165,y:75},e={x:x+35,y:75},o=G.mid(a,c);d.polygon([a,b,c,e]);const mark=(p,q,n,col=Ink.purple)=>d.raw(TeachDraw.marks(p,q,n,col));
   if(i===0){mark(a,b,1);mark(e,c,1);mark(a,e,2,Ink.green);mark(b,c,2,Ink.green);}
   if(i===1){mark(a,b,1);mark(e,c,1);d.text(x+72,253,'AB = CD, AB ∥ CD',Ink.purple,13);}
   if(i===2){d.line(a,c);d.line(b,e,Ink.green);mark(a,o,1);mark(o,c,1);mark(b,o,2,Ink.green);mark(o,e,2,Ink.green);}
   [a,b,c,e].forEach((p,j)=>d.raw(G.point(p,['A','B','C','D'][j],false,'',{x:0,y:j<2?23:-17})));
   if(i===0)d.text(x+83,300,'Обе пары сторон равны',Ink.purple,13);if(i===1)d.text(x+83,300,'Одна пара: равны и ∥',Ink.purple,13);if(i===2)d.text(x+83,300,'Диагонали делятся пополам',Ink.purple,13);
  }
 }else if(kind==='square-properties'){
  const svg=TeachDraw.scene('square',{diagonals:true});d.raw(svg.replace(/^<svg[^>]*>|<\/svg>$/g,''));d.text(320,325,'Прямые углы + равные стороны',Ink.green,19);
 }else if(kind==='trapezoid-axis'){
  d.p('A',115,265);d.p('B',525,265);d.p('C',440,75);d.p('D',200,75);d.polygon(['A','B','C','D']);d.line({x:320,y:30},{x:320,y:300},Ink.green,'5 5');d.mark('A','D',1);d.mark('B','C',1);d.angle('D','A','B','α','#d7eadd');d.angle('A','B','C','α','#d7eadd');d.labels();d.text(320,330,'Ось отражения проходит через середины оснований',Ink.green,16);
 }else if(kind==='parallelogram-center'){
  return InlineDraw.scene('diagonal-halves');
 }else if(kind==='line-circle'){
  [90,70,40].forEach((distance,i)=>{const x=110+i*210,y=140,R=70;d.circle(x,y,R);d.p('O'+i,x,y);d.line({x:x-90,y:y+distance},{x:x+90,y:y+distance},Ink.green);d.line({x,y},{x,y:y+distance},Ink.orange,'5 4');d.raw(G.right({x,y:y+distance},{x,y},{x:x+70,y:y+distance}));d.text(x+17,y+distance/2,'d',Ink.orange,17);if(distance<R){const dx=Math.sqrt(R*R-distance*distance);d.raw(G.point({x:x-dx,y:y+distance},'',false));d.raw(G.point({x:x+dx,y:y+distance},'',false));}d.text(x,310,['d > R: нет общих точек','d = R: касание','d < R: две общие точки'][i],Ink.green,14);});
 }else if(kind==='cyclic-rectangle'||kind==='cyclic-trapezoid'){
  const pts=kind==='cyclic-rectangle'?[{x:190,y:240},{x:450,y:240},{x:450,y:90},{x:190,y:90}]:[{x:190,y:220},{x:450,y:220},{x:410,y:90},{x:230,y:90}],o=G.circum(...pts.slice(0,3));d.circle(o.x,o.y,G.dist(o,pts[0]));d.polygon(pts);pts.forEach((p,i)=>d.raw(G.point(p,['A','B','C','D'][i],false,'',{x:i<2?0:i===2?15:-15,y:i<2?23:-17})));if(kind==='cyclic-rectangle'){d.raw(G.right(pts[0],pts[1],pts[3]));d.raw(G.right(pts[2],pts[1],pts[3]));}else{d.raw(G.wedge(pts[1],pts[0],pts[3],30,'#d4e9dd','α'));d.raw(G.wedge(pts[1],pts[2],pts[3],30,'#eadbf6','180° − α'));}
 }else if(kind==='angle-construction'){
  const o={x:85,y:265},a={x:540,y:265},c={x:370,y:40},radius=190,l=G.dist(o,c),u={x:o.x+radius,y:o.y},v={x:o.x+radius*(c.x-o.x)/l,y:o.y+radius*(c.y-o.y)/l},m=G.mid(u,v),r=145,h=Math.sqrt(r*r-G.dist(u,v)**2/4),nx=-(v.y-u.y)/G.dist(u,v),ny=(v.x-u.x)/G.dist(u,v),p1={x:m.x+h*nx,y:m.y+h*ny},p2={x:m.x-h*nx,y:m.y-h*ny},p=G.dist(p1,o)>G.dist(p2,o)?p1:p2;d.line(o,a);d.line(o,c);d.arc(o,radius,Math.atan2(c.y-o.y,c.x-o.x)-.1,.12,Ink.muted);[u,v].forEach(q=>{let theta=Math.atan2(p.y-q.y,p.x-q.x);d.arc(q,r,theta-.3,theta+.3,Ink.orange)});d.line(o,p,Ink.green,'',3);[[o,'O'],[a,'A'],[c,'C'],[u,'U'],[v,'V'],[p,'M']].forEach(([q,n])=>d.raw(G.point(q,n,false,'',{x:n==='M'?17:0,y:n==='U'||n==='A'?24:-17})));d.text(320,330,'OU = OV · UM = VM · OM — общая',Ink.green,18);
 }else if(kind==='tangential-parts'){
  const o={x:320,y:165},r=90,ns=[0,80,180,265].map(a=>({x:Math.cos(a*Math.PI/180),y:Math.sin(a*Math.PI/180)})),ps=ns.map((n,i)=>{let z=ns[(i+3)%4],det=z.x*n.y-z.y*n.x;return {x:o.x+r*(n.y-z.y)/det,y:o.y+r*(z.x-n.x)/det}});d.polygon(ps);d.circle(o.x,o.y,r,Ink.green,'#e6f1ea');ps.forEach((p,i)=>d.raw(G.point(p,['A','B','C','D'][i],false,'',{x:p.x<320?-17:17,y:p.y>240?24:-17})));ps.forEach((p,i)=>{let m=G.mid(p,ps[(i+1)%4]),n=ns[i];d.text(m.x+31*n.x,m.y+31*n.y,['x + y','y + z','z + t','t + x'][i],[Ink.purple,Ink.green,Ink.orange,Ink.blue][i],18)});d.text(320,332,'AB + CD = BC + AD = x + y + z + t',Ink.green,17);

 }
 return d.result();
 }
};
