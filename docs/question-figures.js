const QT=(angles={},sides={},more={})=>PD('triangle',{angles,sides,...more});
const QR=(sides={},angles={},more={})=>PD('right',{sides,angles,...more});
const QI=(angles={},sides={},more={})=>PD('iso',{angles,sides,equalSides:[['A','B'],['A','C']],...more});
const QQ=(kind,sides={},more={})=>PD(kind,{sides,...more});
const QF=(kind,facts,target='обосновать вывод')=>PD(kind,{facts,target});
const MAIN_MODELS={
read:[QT({}, {},{equalLook:true,target:'что действительно известно?'}),QF('quad','ABC и ADC имеют общую AC'),QI(),PD('segment',{values:{AM:'4',MB:'7'},target:'AB'})],
'angle-basics':[PD('angle-bisector',{whole:'74°',half:'?',target:'∠AOM'}),QF('distance','P вне прямой l','расстояние от P до l'),PD('angle-bisector',{whole:'?',half:'39°',target:'∠AOC'}),QF('angle-types','Сравни угол с 90° и 180°','найти тупой угол в вариантах')],
proof:[QQ('rectangle',{}, {target:'контрпример к утверждению о квадрате'}),QT({B:'α',C:'α'},{},{target:'какой это вид утверждения?'}),QF('side-only','AB = DE — только одна пара сторон','достаточно ли данных?'),QT({},{},{target:'что считается доказательством общего утверждения?'})],
vertical:[PD('angle-pair',{first:'128°',second:'?',target:'второй смежный угол'}),PD('angle-pair',{pair:'vertical',first:'67°',second:'?',target:'вертикальный угол'}),PD('angle-pair',{first:'x',second:'4x',layoutAngle:36,target:'меньший угол'}),QF('neighbor-rays','У углов одна вершина и одна общая сторона','достаточно ли этого для смежности?')],
parallel:[PD('parallel-problem',{pair:'same-side',first:'112°',second:'?',parallel:true}),PD('parallel-problem',{pair:'alternate',first:'58°',second:'58°',target:'параллельны ли прямые?'}),PD('parallel-problem',{pair:'alternate',first:'3x + 5',second:'65°',parallel:true,layoutAngle:65,target:'x'}),PD('parallel-problem',{pair:'same-side',first:'80°',second:'99°',target:'параллельны ли прямые?'})],
'triangle-sum':[QT({A:'48°',B:'67°',C:'?'},{},{shapeAngles:[48,67,65]}),PD('external',{angles:{A:'42°',B:'73°'},external:{at:'C',value:'?'},shapeAngles:[42,73,65],target:'внешний угол при C'}),PD('external',{angles:{A:'57°',B:'?'},external:{at:'C',value:'132°'},shapeAngles:[57,75,48],target:'∠B'}),PD('angle-facts',{facts:'Два угла: 95° и 90°',target:'может ли существовать третий положительный угол?'})],
congruence:[PD('congruence-sas',{target:'выбрать признак'}),PD('similar',{k:2,facts:'Углы равны · стороны второго вдвое длиннее',target:'равны ли треугольники?'}),PD('congruence-asa',{target:'выбрать признак'}),PD('congruence-sss',{target:'какие углы соответствуют друг другу?'})],
isosceles:[QI({A:'40°',B:'?',C:'?'}),QI({},{},{line:'AM',target:'что следует из условия?'}),QI({A:'?',B:'38°',C:'?'}),QT({B:'α',C:'α'},{},{target:'какие стороны равны?'})],
'triangle-lines':[QT({},{},{line:'AM',target:'тип AM'}),QT({}, {BC:'18',BM:'?'},{line:'AM',target:'BM'}),QT({},{},{line:'CH',lineType:'height',target:'определение высоты'}),QT({C:'86°'},{},{line:'CL',lineType:'bisector',target:'∠ACL'})],
inequality:[QF('existence','Проверь суммы пар сторон в каждом варианте','какая тройка возможна?'),QT({}, {AB:'5',BC:'7',AC:'9'},{target:'наибольший угол'}),QT({}, {AB:'6',AC:'9',BC:'x'},{target:'наибольшее целое x'}),QT({A:'35°',B:'85°',C:'60°'},{},{shapeAngles:[35,85,60],target:'наибольшая сторона'})],
locus:[PD('locus-single',{values:{PA:'13',PB:'?'},target:'PB'}),QF('construction','Из A и B проведены дуги одного радиуса','какой радиус даст два пересечения?'),PD('bisector-distance',{facts:'P внутри угла · расстояния до сторон равны',values:{distance:'7'},target:'расстояние до второй стороны'}),QF('construction','Обе дуги имеют один радиус','почему их пересечения равноудалены от A и B?')],
tangent:[QF('tangent','OT — радиус · PT — касательная','∠OTP'),PD('chord',{values:{chord:'16',half:'?'},target:'AM'}),PD('tangents',{values:{PT:'4x − 1',PS:'2x + 7'},target:'x'}),PD('chord',{numericRadius:10,numericChord:16,values:{radius:'10',chord:'16',distance:'?'},target:'OM'})],
centers:[QF('triangle','Нужно найти центр окружности через три вершины','какие линии пересекать?'),QF('triangle','Нужно найти центр окружности, касающейся трёх сторон','где находится центр?'),PD('right-circle',{values:{hypotenuse:'26',radius:'?'},target:'R'}),PD('incircle',{facts:'S = 36 см² · полупериметр p = 18 см',values:{radius:'?'},target:'r'})],
parallelogram:[QQ('quad',{AC:'18',AO:'?'},{diagonals:true,target:'AO'}),QQ('quad',{}, {diagonals:true,facts:'AO = OC · BO = OD',target:'тип ABCD'}),QQ('quad',{}, {angles:{A:'73°',B:'?'},facts:'ABCD — параллелограмм',target:'∠B'}),QF('quad-criteria','Сравни данные условия с признаками','достаточный набор условий')],
'quad-family':[QQ('rectangle',{}, {facts:'Все стороны равны · все углы прямые',target:'свойства квадрата'}),QQ('rectangle',{AC:'14',BD:'?'},{diagonals:true,target:'BD'}),QQ('quad',{}, {diagonals:true,facts:'Параллелограмм · AC ⟂ BD',target:'тип ABCD'}),QQ('rhombus',{AC:'18',BD:'24',AB:'?'},{diagonals:true,target:'сторону'})],
trapezoid:[QQ('trapezoid',{}, {angles:{A:'68°',D:'?'},target:'соседний угол при AD'}),QQ('quad',{}, {diagonals:true,target:'центр симметрии'}),QQ('trapezoid',{}, {angles:{A:'77°',B:'?'},facts:'Трапеция равнобокая',target:'∠B'}),QF('central-symmetry','Для центра нужны пары точек с одной общей серединой','выбрать фигуру')],
thales:[PD('midline',{sides:{AB:'18',MN:'?'},target:'MN'}),QQ('trapezoid',{AB:'16',CD:'8',MN:'?'},{midline:true,target:'MN'}),PD('proportional',{ratio:1/3,sides:{CD:'2',DA:'4',CE:'3',EB:'?'},facts:'DE ∥ AB',target:'EB'}),QQ('trapezoid',{AB:'12',CD:'?',MN:'15'},{midline:true,target:'CD'})],
similarity:[PD('similar',{sides:{AB:'7',DE:'?'},facts:'Коэффициент от первого ко второму k = 3',target:'DE'}),QF('similar','Сравни условия признаков подобия','достаточный признак'),PD('similar',{facts:'P₁ = 18 см · k = 2,5',target:'P₂'}),QF('similar-criteria','Рассматриваем второй признак подобия','какие условия нужны?')],
medians:[PD('median-problem',{facts:'CM = 15 см · G — пересечение медиан',values:{CG:'?',GM:'?'},target:'CG',orientation:'C'}),PD('median-problem',{values:{AG:'12',GM:'?'},target:'GM'}),PD('median-problem',{values:{GM:'7',AG:'?'},target:'AM'}),QF('median-ratio','Каждая пара медиан делит третью в отношении 2 : 1','почему точки совпадают?')],
'triangle-area':[QT({}, {AB:'12',CH:'5'},{line:'CH',lineType:'height',target:'S'}),PD('equal-heights',{facts:'Общее основание · вершины на одной параллели',target:'как меняется площадь?'}),QT({}, {AB:'12',CH:'?'},{line:'CH',lineType:'height',facts:'S = 54 см²',target:'CH'}),QQ('quad',{AB:'7',CH:'8'},{height:true,target:'S'})],
'quad-area':[QQ('trapezoid',{AB:'14',CD:'6',CH:'4'},{height:true,target:'S'}),QQ('rhombus',{AC:'10',BD:'24'},{diagonals:true,target:'S'}),QQ('rectangle',{AC:'12'},{diagonals:true,facts:'ABCD — квадрат',target:'S'}),QQ('trapezoid',{MN:'9',CH:'7'},{height:true,midline:true,target:'S'})],
'area-scale':[PD('similar',{facts:'Все длины увеличены в 3 раза',target:'во сколько раз увеличилась площадь?'}),PD('similar',{facts:'Подобные треугольники · S₁ = 16, S₂ = 100',target:'коэффициент длин'}),PD('similar',{facts:'k = 0,5 · S₁ = 80 см²',target:'S₂'}),QF('equal-area','У прямоугольников одинаковые площади','следует ли подобие?')],
'right-properties':[QR({BC:'18',AM:'?'},{},{line:'AM',target:'AM'}),QR({BC:'14',AC:'?'},{B:'30°'},{target:'AC'}),QR({BC:'?',AC:'8'},{B:'30°'},{target:'BC'}),QR({AM:'11',BC:'?'},{},{line:'AM',target:'BC'})],
pythagoras:[QR({AC:'6',AB:'8',BC:'?'},{},{target:'BC'}),QR({BC:'13',AC:'5',AB:'?'},{},{target:'AB'}),QQ('rectangle',{AC:'25',AB:'7',BC:'?'},{diagonals:true,target:'BC'}),QT({},{},{target:'проверить предложенные тройки сторон'})],
trig:[QR({AC:'3',AB:'4',BC:'5'},{B:'α'},{target:'sin α'}),QR({AC:'3',AB:'4',BC:'5'},{B:'α'},{target:'tg α'}),QR({BC:'15',AC:'?'},{B:'α'},{facts:'sin α = 0,8',target:'AC'}),QR({}, {B:'α'},{facts:'sin α = 0,6',target:'cos α'})],
'trig-values':[QR({BC:'10 м',AC:'?'},{B:'30°'},{target:'высоту подъёма'}),PD('height-problem',{values:{distance:'12 м',angle:'45°',eye:'1,6 м',height:'?'},target:'высоту башни'}),PD('height-problem',{values:{distance:'9 м',angle:'45°',eye:'0',height:'?'},target:'высоту точки'}),QR({BC:'18',AB:'?'},{B:'60°'},{target:'прилежащий катет'})],
inscribed:[PD('inscribed',{arc:124,angleP:'?',target:'∠APB'}),PD('diameter',{angleP:'?',target:'∠APB'}),PD('inscribed',{arc:94,arcLabel:'?',angleP:'47°',target:'меру дуги AB'}),PD('inscribed',{arc:80,pAngle:270,angleP:'?',target:'∠APB'})],
'chord-angles':[PD('chord-arcs',{values:{arcAB:'80°',arcCD:'120°'},target:'∠APB'}),PD('secant-arcs',{values:{far:'150°',near:'50°'},target:'∠P'}),PD('tangent-arc',{values:{angle:'35°',arc:'?'},target:'меру дуги'}),PD('two-tangent-problem',{values:{central:'125°',external:'?'},target:'∠APB'})],
cyclic:[PD('cyclic-given',{angles:{A:'112°',C:'?'},target:'∠C'}),PD('tangential',{sides:{AB:'5',BC:'7',CD:'9',AD:'?'},target:'AD'}),PD('cyclic-given',{angles:{B:'103°',D:'?'},target:'∠D'}),QQ('quad',{}, {facts:'Выпуклый ABCD · AB + CD = BC + AD',target:'существует ли вписанная окружность?'})],
'two-circles':[PD('circles-one',{values:{R:7,r:3,d:'?'},layoutD:10,target:'d',mode:'external'}),PD('circles-one',{values:{R:7,r:3,d:6},target:'число общих точек'}),PD('circles-one',{values:{R:9,r:4,d:'?'},layoutD:5,mode:'internal',target:'d'}),PD('circles-one',{values:{R:5,r:5,d:0},target:'число общих точек'})],
strategy:[PD('midline',{facts:'M, N — середины · P(ABC) = 42 см',target:'P(CMN)'}),QQ('rectangle',{AB:'5',BC:'12',AC:'?'},{diagonals:true,target:'выбрать первый шаг'}),QI({}, {AB:'10',AC:'10',BC:'12'},{target:'S'}),PD('midline',{target:'какую теорему использовать?'})],
final:[QR({AB:'12',AC:'9',AM:'?'},{},{line:'AM',target:'AM'}),QQ('rectangle',{AB:'12',BC:'5'},{facts:'Линейные размеры затем увеличены в 2 раза',target:'новую площадь'}),QQ('rectangle',{AC:'17',AB:'8',BC:'?'},{diagonals:true,target:'S'}),PD('diameter',{numericAP:5,numericDiameter:13,values:{diameter:'13',AP:'5',BP:'?'},target:'S(APB)'})]
};

const REPEAT_NEW_MODELS={
read:[PD('segment',{values:{AB:'19',AM:'7',MB:'?'},target:'MB'}),QT({A:'90°'},{},{target:'можно ли пользоваться доказанным углом?'})],
'angle-basics':[PD('angle-bisector',{whole:'?',half:'46°'}),PD('angle-pair',{first:'67°',second:'?'})],
proof:[QT({},{},{facts:'Проверено несколько примеров',target:'достаточно ли этого для доказательства?'}),PD('angle-facts',{facts:'Предположение привело к x < x',target:'есть ли противоречие?'})],
vertical:[PD('angle-pair',{pair:'vertical',bothAdjacent:true,first:'34°',second:'',target:'сумму двух смежных с данным углов'}),PD('angle-pair',{pair:'vertical',first:'5x − 7',second:'3x + 19',layoutAngle:58,target:'x'})],
parallel:[PD('parallel-problem',{pair:'corresponding',first:'α',second:'84°',extraAdjacent:true,layoutAngle:84,parallel:true,target:'смежный с данным угол'}),PD('parallel-problem',{pair:'alternate',first:'42°',second:'43°',target:'параллельны ли прямые?'})],
'triangle-sum':[QT({A:'x',B:'2x',C:'6x'},{},{shapeAngles:[20,40,120],target:'наибольший угол'}),QR({}, {B:'26°',C:'?'},{target:'∠C'})],
congruence:[PD('quad',{kite:true,diagonals:true,facts:'AB = AD · BC = DC',target:'недостающее равенство для признака'}),PD('side-only',{facts:'AB = DE · AC = DF · ∠B = ∠E',target:'можно ли применить первый признак?'})],
isosceles:[QI({B:'65°',A:'?',C:'?'}),QI({}, {BM:'9',BC:'?'},{line:'AM',target:'BC'})],
'triangle-lines':[QF('outside-height','H находится на продолжении AB · CH ⟂ AB','сохраняется ли определение высоты?'),QT({}, {BC:'26',MC:'?'},{line:'AM',target:'MC'})],
inequality:[QT({}, {AB:'4',AC:'11',BC:'x'},{target:'наименьшее целое x'}),QT({}, {AB:'больше',AC:'меньше'},{target:'сравнить ∠C и ∠B'})],
locus:[PD('locus-single',{values:{PB:'17',PA:'?'},target:'PA'}),PD('construction',{facts:'AB = 10 см · радиусы обеих дуг 4 см',target:'будут ли пересечения?'})],
tangent:[PD('tangents',{rename:{T:'A',S:'B'},values:{PT:'19',PS:'?'},target:'PB'}),PD('chord',{numericRadius:5,numericDistance:3,values:{radius:'5',distance:'3',chord:'?'},target:'AB'})],
centers:[PD('incircle',{facts:'S = 84 см² · P = 42 см',values:{radius:'?'},target:'r'}),QF('triangle','Треугольник тупоугольный','где центр описанной окружности?')],
parallelogram:[QQ('quad',{}, {angles:{A:'121°',C:'?'},facts:'ABCD — параллелограмм',target:'∠C'}),QQ('quad',{BO:'8',BD:'?'},{diagonals:true,target:'BD'})],
'quad-family':[QQ('quad',{}, {diagonals:true,facts:'Параллелограмм · AC = BD · AC ⟂ BD',target:'тип ABCD'}),QQ('rhombus',{AB:'13',AC:'10',BD:'?'},{diagonals:true,target:'BD'})],
trapezoid:[QQ('trapezoid',{}, {angles:{A:'102°',D:'?'},target:'∠D'}),QQ('rectangle',{}, {facts:'Все стороны равны: квадрат',target:'число осей симметрии'})],
thales:[PD('midline',{sides:{MN:'13',AB:'?'},target:'AB'}),PD('proportional',{ratio:.4,sides:{CB:'20',CE:'?'},facts:'DE ∥ AB · CD/CA = 2/5',target:'CE'})],
similarity:[PD('similar',{sides:{AB:'15',DE:'6'},target:'коэффициент от первого ко второму'}),PD('shadows',{values:{h1:2,s1:3,s2:12},target:'высоту дерева'})],
medians:[PD('median-problem',{values:{AG:'14',GM:'?'},target:'AM'}),PD('median-problem',{orientation:'C',facts:'CM = 24 см',values:{GM:'?'},target:'GM'})],
'triangle-area':[QT({}, {AB:'15',CH:'8'},{line:'CH',lineType:'height',target:'S'}),QQ('quad',{AB:'?',CH:'6'},{height:true,facts:'S = 72 см²',target:'AB'})],
'quad-area':[QQ('trapezoid',{AB:'17',CD:'9',CH:'6'},{height:true,target:'S'}),QQ('rhombus',{AC:'12',BD:'?'},{diagonals:true,facts:'S = 96 см²',target:'BD'})],
'area-scale':[PD('similar',{facts:'Линейный коэффициент k = 4',target:'коэффициент площадей'}),PD('similar',{facts:'Площади 81 и 144 · фигуры подобны',target:'коэффициент длин'})],
'right-properties':[QR({AC:'11',BC:'?'},{B:'30°'},{target:'BC'}),QR({BC:'30',AM:'?'},{},{line:'AM',target:'AM'})],
pythagoras:[QR({AB:'15',AC:'8',BC:'?'},{},{target:'BC'}),QR({BC:'29',AC:'20',AB:'?'},{},{target:'AB'})],
trig:[QR({AC:'7',BC:'25'},{B:'α'},{target:'sin α'}),QR({AC:'9',AB:'12'},{B:'α'},{target:'tg α'})],
'trig-values':[QR({BC:'26',AC:'?'},{B:'30°'},{target:'AC'}),PD('height-problem',{values:{distance:'20 м',angle:'45°',eye:'1,7 м',height:'?'},target:'высоту башни'})],
inscribed:[PD('inscribed',{arc:156,angleP:'?',target:'∠APB'}),PD('inscribed',{arc:134,arcLabel:'?',angleP:'67°',target:'центральный угол той же дуги'})],
'chord-angles':[PD('chord-arcs',{values:{arcAB:'90°',arcCD:'130°'},target:'∠APB'}),PD('secant-arcs',{values:{far:'170°',near:'30°'},target:'∠P'})],
cyclic:[PD('cyclic-given',{angles:{A:'46°',C:'?'},target:'∠C'}),PD('tangential',{sides:{AB:'8',BC:'10',CD:'13',AD:'?'},target:'AD'})],
'two-circles':[PD('circles-one',{values:{R:12,r:5,d:'?'},layoutD:17,mode:'external',target:'d'}),PD('circles-one',{values:{R:7,r:3,d:6},target:'число общих касательных'})],
strategy:[QI({}, {AB:'5',AC:'5',BC:'6'},{target:'S'}),PD('midline',{facts:'M, N — середины · S(ABC) = 100 см²',target:'S(CMN)'})],
final:[QQ('rectangle',{AC:'10',AB:'8',BC:'?'},{diagonals:true,target:'периметр'}),QR({AB:'12',AC:'5',AM:'?'},{},{line:'AM',target:'AM'})]
};
for(const l of LESSONS){
 if(MAIN_MODELS[l.id]?.length!==4||REPEAT_NEW_MODELS[l.id]?.length!==2)throw new Error('Не проверены чертежи заданий: '+l.id);
 l.questions.forEach((q,i)=>q.problemModel=MAIN_MODELS[l.id][i]);
 l.repeatQuestions.slice(0,2).forEach((q,i)=>q.problemModel=REPEAT_NEW_MODELS[l.id][i]);
}
// A resumed question must retain its own full condition.
LESSONS.find(l=>l.id==='trig').questions[1].prompt='Относительно α противолежащий катет равен 3, прилежащий 4, гипотенуза 5. Найди tg α десятичной дробью.';

const DIAGNOSTIC_MODELS=[
QT(),PD('angle-pair',{first:'115°',second:'?'}),PD('parallel-problem',{pair:'same-side',first:'73°',second:'?',parallel:true}),QI({A:'36°',B:'?'}),PD('congruence-sas'),QT({}, {},{target:'линии для центра вписанной окружности'}),QQ('quad',{AC:'22',AO:'?'},{diagonals:true}),PD('similar',{sides:{AB:'4',DE:'10',BC:'6',EF:'?'}}),QT({}, {AB:'10',CH:'6'},{line:'CH',lineType:'height',target:'S'}),QR({BC:'10',AC:'6',AB:'?'}),QR({AC:'5',AB:'12',BC:'13'},{B:'α'},{target:'cos α'}),PD('inscribed',{arc:140,angleP:'?'}),PD('angle-bisector',{whole:'106°',half:'?'}),QQ('rectangle'),PD('angle-pair',{pair:'vertical',first:'82°',second:'?'}),QT({}, {},{line:'AM'}),QT(),QF('tangent','Радиус проведён к точке касания','угол между радиусом и касательной'),QQ('quad',{}, {diagonals:true,facts:'AC ⟂ BD'}),QQ('trapezoid',{AB:'15',CD:'7',MN:'?'},{midline:true}),PD('similar',{facts:'Все длины увеличены в 3 раза',target:'изменение площади'}),QQ('rhombus',{AC:'6',BD:'10'},{diagonals:true,target:'S'}),QR({AC:'6',BC:'?'},{B:'30°'}),PD('cyclic-given',{angles:{A:'127°',C:'?'}})
];
if(DIAGNOSTIC_MODELS.length!==DIAGNOSTIC.length)throw new Error('Не проверены чертежи диагностики');
DIAGNOSTIC.forEach((d,i)=>d.q.problemModel=DIAGNOSTIC_MODELS[i]);
