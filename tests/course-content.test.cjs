const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.join(__dirname,'../docs');
let rendered='';
const document={getElementById:id=>id==='app'?{set innerHTML(value){rendered=value}}:null,querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){}};
const context=vm.createContext({console,document,window:{addEventListener(){},scrollTo(){}},location:{hash:'#about'},localStorage:{getItem:()=>null,setItem(){}},setTimeout,clearTimeout});
const files=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"><\/script>/g)].map(m=>m[1]);
for(const f of files)vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context,{filename:f});
vm.runInContext('this.api={LESSONS,DIAGNOSTIC,TeachDraw,criterionDiagram,lessonPage,lessonQuestions,practiceBody,cleanState,practiceState,InlineDraw,ProblemDraw,renderConcept};',context);
const A=context.api;
assert.equal(A.LESSONS.length,32);assert.equal(A.DIAGNOSTIC.length,24);
// A statement diagram must show its givens without displaying the calculated answer.
const externalModel=A.LESSONS.find(l=>l.id==='triangle-sum').details.examples[1].problemModel;
const textLabels=svg=>[...svg.matchAll(/<text\b[^>]*>(.*?)<\/text>/g)].map(m=>m[1]);
const initialExternal=textLabels(A.ProblemDraw.scene(externalModel));
assert(initialExternal.includes('124°'));assert(initialExternal.includes('49°'));
assert.equal(initialExternal.filter(t=>t==='?').length,2);
assert(!initialExternal.includes('75°'));assert(!initialExternal.includes('56°'));
const solvedExternal=textLabels(A.ProblemDraw.scene(externalModel,true));
assert(solvedExternal.includes('75°'));assert(solvedExternal.includes('56°'));
const externalHTML=A.lessonPage(A.LESSONS.find(l=>l.id==='triangle-sum'),'explain');
assert(externalHTML.lastIndexOf('class="worked-steps"')<externalHTML.indexOf('data-problem-state="solution"'));
for(const d of A.DIAGNOSTIC){assert(d.q.problemModel);assert(!/NaN|Infinity|undefined/.test(A.ProblemDraw.scene(d.q.problemModel)));}
let figures=0,words=0,inlineFigures=0,concepts=0,problemDiagrams=0;
const illustrations=[];
for(const l of A.LESSONS){
  const d=l.details;
  for(const c of d.concepts){const paragraphs=[...A.renderConcept(c).matchAll(/<p>([\s\S]*?)<\/p>/g)].map(m=>m[1]).join(' ').replace(/\s+/g,' ').trim();const escaped=c.text.replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])).replace(/\s+/g,' ').trim();assert.equal(paragraphs,escaped,l.id+': interleaving must preserve the complete explanation');}

  assert(d.intro.length>180,l.id+' needs a connected introduction');
  assert(d.concepts.length>=3||l.id==='read',l.id+' needs a full explanation');
  assert.equal(d.examples.length,2);
  assert.equal(l.questions.length,4);
  assert.equal(l.repeatQuestions.length,4);
  const mainPrompts=new Set(l.questions.map(q=>q.prompt));
  assert(l.repeatQuestions.filter(q=>!mainPrompts.has(q.prompt)).length>=2);
  for(const q of [...l.questions,...l.repeatQuestions]){
    assert(q.prompt&&q.explain&&q.hint);
    if(q.options){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.equal(q.options.filter(o=>o===q.answer).length,1);}
    else assert(Number.isFinite(q.answer));
  }
  for(const c of d.concepts){concepts++;assert(c.visuals?.length,l.id+': concept without an inline visual');for(const v of c.visuals){const html=A.InlineDraw.figure(v);assert(!/NaN|Infinity|undefined/.test(html),l.id+': invalid inline figure '+v.kind);if(v.kind!=='reasoning'){const svg=A.InlineDraw.scene(v.kind,v.opts||{});assert(svg.length>350,l.id+': empty inline scene '+v.kind);illustrations.push(svg);}inlineFigures++;}}
  for(const x of [...d.examples,...l.questions,...l.repeatQuestions]){assert(x.problemModel,l.id+': missing condition diagram');for(const solved of x.problemModel.solution?[false,true]:[false]){const svg=A.ProblemDraw.scene(x.problemModel,solved);assert(!/NaN|Infinity|undefined/.test(svg),l.id+': invalid problem '+x.problemModel.kind);assert(svg.length>300,l.id+': empty problem '+x.problemModel.kind);illustrations.push(svg);problemDiagrams++;}}
  for(const x of d.examples){assert(x.given&&x.answer);assert(x.steps.length>=2);assert(x.figure);}
  for(const x of [...d.concepts,...d.examples,...l.questions].filter(x=>x.figure)){
    const svg=A.TeachDraw.scene(x.figure,x.opts||x.figureOpts||{});
    assert(!/NaN|Infinity|undefined/.test(svg),l.id+' has invalid SVG');
    assert(svg.length>400,l.id+': empty illustration '+x.figure);
    illustrations.push(svg);figures++;
  }
  for(const tab of ['explain','explore','practice']){
    const html=A.lessonPage(l,tab);
    assert(!html.includes('Если потерялась нить'));
    assert(!html.includes('Главная навигация'));
    assert(!html.includes('undefined'));
    if(tab==='explain'){assert(html.includes(d.intro));assert(html.includes('Разобранный пример 2'));}
    if(tab==='practice')assert(html.includes('1 из 4'));
  }
  const doneHTML=A.practiceBody(l,{index:4,answers:Array(4).fill({assisted:false})});
  assert(doneHTML.includes('Без подсказок и исправлений: 4 из 4'));
  words+=[d.intro,...d.concepts.map(c=>c.text),...d.examples.flatMap(x=>[x.given,...x.steps,x.answer])].join(' ').split(/\s+/).length;
}
for(const type of ['sas','asa','sss'])for(let condition=-1;condition<3;condition++)for(const overlap of [false,true]){
 const svg=A.criterionDiagram(type,condition,overlap);assert(!/NaN|undefined/.test(svg));illustrations.push(svg);
}
const geometry=fs.readFileSync(path.join(root,'geometry.js'),'utf8');assert(!geometry.includes("addEventListener('keydown'"));assert(!geometry.includes('клавиш'));
// Check the geometry behind the illustrations, beyond valid SVG syntax.
function circles(svg){return [...svg.matchAll(/<circle\b([^>]+)>/g)].map(m=>Object.fromEntries([...m[1].matchAll(/(cx|cy|r)="([\d.e+-]+)"/g)].map(a=>[a[1],Number(a[2])])));}
const distance=(a,b)=>Math.hypot(a.cx-b.cx,a.cy-b.cy);
const angle=(a,o,b)=>Math.acos(Math.max(-1,Math.min(1,((a.cx-o.cx)*(b.cx-o.cx)+(a.cy-o.cy)*(b.cy-o.cy))/(distance(a,o)*distance(b,o)))))*180/Math.PI;
let proportional=A.TeachDraw.scene('proportional');
assert.equal((proportional.match(/<line\b/g)||[]).length,1,'Proportional sides must not carry equal-half marks');
const line=proportional.match(/<line x1="([^"]+)" y1="([^"]+)" x2="([^"]+)" y2="([^"]+)"/).slice(1).map(Number);
assert(Math.abs(line[1]-line[3])<1e-8);assert(Math.abs(line[2]-line[0]-400/3)<1e-8);
const inscribed=circles(A.TeachDraw.scene('opposite-inscribed'));
assert(Math.abs(angle(inscribed[1],inscribed[3],inscribed[2])-50)<1e-8);
assert(Math.abs(angle(inscribed[1],inscribed[4],inscribed[2])-130)<1e-8);
const tangents=circles(A.TeachDraw.scene('two-tangents'));
for(const point of [tangents[3],tangents[4]]){
 assert(Math.abs(distance(point,tangents[1])-105)<1e-8);
 const dot=(point.cx-tangents[1].cx)*(point.cx-tangents[2].cx)+(point.cy-tangents[1].cy)*(point.cy-tangents[2].cy);
 assert(Math.abs(dot)<1e-7,'Tangent must be perpendicular to radius');
}
const circum=circles(A.TeachDraw.scene('right-circumcircle'));
for(const p of circum.slice(1,4))assert(Math.abs(distance(p,circum[4])-circum[0].r)<1e-8);
// Independent calculations for the new worked examples and tricky exercises.
const expected=[
 ['tangent',3,Math.sqrt(10**2-(16/2)**2)],
 ['quad-family',3,Math.hypot(18/2,24/2)],
 ['pythagoras',2,Math.sqrt(25**2-7**2)],
 ['trig',3,Math.sqrt(1-.6**2)],
 ['strategy',2,12*Math.sqrt(10**2-(12/2)**2)/2],
 ['final',3,5*Math.sqrt(13**2-5**2)/2],
 ['quad-area',2,12**2/2],
 ['area-scale',2,80*.5**2],
 ['thales',2,3/(2/4)],
 ['inequality',2,Math.ceil(6+9)-1]
];
for(const[id,index,value]of expected){const q=A.LESSONS.find(l=>l.id===id).questions[index];assert(Math.abs(q.answer-value)<1e-9,id+' arithmetic');}
// Existing completed lessons survive; unfinished old two-question sessions can continue.
const restored=A.cleanState({done:{'triangle-sum':{at:Date.now(),assisted:false}},practice:{'triangle-sum':{index:2,answers:[{},{}]}}});
assert(restored.done['triangle-sum']);assert.equal(restored.practice['triangle-sum'].index,2);
const repeated=A.cleanState({practice:{pythagoras:{index:1,answers:[{}],variant:'repeat'}}});
assert.equal(repeated.practice.pythagoras.variant,'repeat');
const exported=process.argv[2];if(exported)fs.writeFileSync(exported,JSON.stringify(illustrations));
console.log(JSON.stringify({lessons:32,workedExamples:64,mainExercises:128,distinctExercises:192,diagnostic:24,illustrations:figures,words,renderedLessonViews:96,concepts,inlineFigures,problemDiagrams,checks:'passed'}));
