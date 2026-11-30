function renderConcept(c){
 if(!c.visuals)return `<p>${esc(c.text)}</p>${c.figure?TeachDraw.figure(c.figure,'',c.opts):''}`;
 const sentences=typeof Intl!=='undefined'&&Intl.Segmenter?[...new Intl.Segmenter('ru',{granularity:'sentence'}).segment(c.text)].map(s=>s.segment):c.text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[c.text];
 const positions=new Map();
 for(const v of c.visuals){const at=Math.min(sentences.length,Math.max(1,v.after||2));if(!positions.has(at))positions.set(at,[]);positions.get(at).push(v);}
 let html='',paragraph='';
 sentences.forEach((sentence,i)=>{paragraph+=sentence;if(positions.has(i+1)){html+=`<p>${esc(paragraph.trim())}</p>`+positions.get(i+1).map(v=>InlineDraw.figure(v)).join('');paragraph='';}});
 if(paragraph.trim())html+=`<p>${esc(paragraph.trim())}</p>`;return html;
}
function renderTeaching(lesson){
 const d=lesson.details;
 return `<article class="teaching-article"><p class="teaching-lead">${esc(d.intro)}</p><div class="theorem"><span class="reading-label">Что мы разберём</span>${esc(lesson.rule)}</div>${d.concepts.map((c,i)=>`<section class="reading-section" id="reading-${i}"><h2>${esc(c.title)}</h2>${renderConcept(c)}</section>`).join('')}${lesson.id==='congruence'?`<section class="reading-section"><h2>Три признака — три отдельных чертежа</h2>${criterionCards()}</section>`:''}<section class="reading-section examples-section"><h2>Применим это в задачах</h2><p>Сначала на чертеже показаны данные и неизвестные. Новые величины появляются в разборе; рисунок после решения отмечен отдельно.</p>${d.examples.map((x,i)=>`<article class="worked-example"><div class="reading-label">Разобранный пример ${i+1}</div><h3>${esc(x.title)}</h3><p class="example-given">${esc(x.given)}</p>${x.problemModel?ProblemDraw.figure(x.problemModel):TeachDraw.figure(x.figure,x.caption||'Чертёж к условию задачи.',x.opts)}<ol class="worked-steps">${x.steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol>${x.problemModel?.solution?ProblemDraw.figure(x.problemModel,true):''}<p class="example-answer"><strong>Ответ.</strong> ${esc(x.answer)}</p></article>`).join('')}</section><div class="mistake"><strong>На что обратить внимание.</strong><p>${esc(lesson.mistake)}</p></div><div class="reading-recap"><h3>Перед самостоятельным решением</h3><p>Объясни своими словами, почему здесь работает выбранная теорема и какие её условия нужно проверить. Затем реши ${lesson.questions.length} задания: среди них есть вычисления и вопросы о ходе рассуждения.</p></div></article>`;
}
function lessonQuestions(lesson,practice){return practice?.variant==='repeat'?lesson.repeatQuestions:lesson.questions;}
