const CATEGORIES=[
  {
    "id": "family",
    "label": "Семья и дом девушки"
  },
  {
    "id": "school",
    "label": "Школа, учёба и планы девушки"
  },
  {
    "id": "meeting",
    "label": "Знакомство и начало отношений"
  },
  {
    "id": "boyfriend",
    "label": "Парень: учёба, работа и деньги"
  },
  {
    "id": "his-family",
    "label": "Семья парня и отношения с родителями"
  },
  {
    "id": "pregnancy-news",
    "label": "Как узнали о беременности"
  },
  {
    "id": "support",
    "label": "Мнения и поддержка близких"
  },
  {
    "id": "relationship",
    "label": "Совместная жизнь, ссоры и примирения"
  },
  {
    "id": "behavior",
    "label": "Поступки и оценки героев"
  },
  {
    "id": "health",
    "label": "Здоровье, УЗИ и три скрининга"
  },
  {
    "id": "preparation",
    "label": "Пол ребёнка и подготовка к рождению"
  },
  {
    "id": "birth",
    "label": "Роды и выписка"
  },
  {
    "id": "after-birth",
    "label": "После рождения и финал"
  }
];
const EVENTS=[
  {
    "id": "e001",
    "phase": "intro",
    "text": "Папина дочка",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "family"
  },
  {
    "id": "e002",
    "phase": "intro",
    "text": "Мамина дочка",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "family"
  },
  {
    "id": "e003",
    "phase": "intro",
    "text": "Трудные отношения с мамой",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "family"
  },
  {
    "id": "e004",
    "phase": "intro",
    "text": "Трудные отношения в школе из-за вызывающего внешнего вида",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "school"
  },
  {
    "id": "e005",
    "phase": "intro",
    "text": "Хотела стать мастером маникюра / бровистом / визажистом",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "school"
  },
  {
    "id": "e006",
    "phase": "intro",
    "text": "Ушла после 9 класса",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "school"
  },
  {
    "id": "e008",
    "phase": "intro",
    "text": "Хочет съехать от родителей",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "relationship"
  },
  {
    "id": "e009",
    "phase": "intro",
    "text": "Хочет, чтобы её обеспечивали",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "boyfriend"
  },
  {
    "id": "e011",
    "phase": "intro",
    "text": "Парень отчислился / не учится",
    "sample": false,
    "group": "education",
    "retired": false,
    "category": "boyfriend"
  },
  {
    "id": "e012",
    "phase": "intro",
    "text": "Парень учится в колледже",
    "sample": false,
    "group": "education",
    "retired": false,
    "category": "boyfriend"
  },
  {
    "id": "e013",
    "phase": "intro",
    "text": "Парень хорошо зарабатывает",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "boyfriend"
  },
  {
    "id": "e014",
    "phase": "intro",
    "text": "Парень не работает",
    "sample": false,
    "group": "unemployed",
    "retired": false,
    "category": "boyfriend"
  },
  {
    "id": "e015",
    "phase": "intro",
    "text": "Кто-то живёт в частном доме",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "family"
  },
  {
    "id": "e016",
    "phase": "relations",
    "text": "Парень БАБНИК",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "behavior"
  },
  {
    "id": "e017",
    "phase": "relations",
    "text": "Надо бы расстаться с парнем, но я не могу, ведь я ЖДУ РЕБЁНКА",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "relationship"
  },
  {
    "id": "e018",
    "phase": "intro",
    "text": "Первый секс через 1–3 месяца",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "meeting"
  },
  {
    "id": "e019",
    "phase": "pregnancy",
    "text": "Предохранялись, но потом забили",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "pregnancy-news"
  },
  {
    "id": "e020",
    "phase": "pregnancy",
    "text": "У него всё под контролем",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "pregnancy-news"
  },
  {
    "id": "e021",
    "phase": "pregnancy",
    "text": "Втайне ото всех сделала тест",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "pregnancy-news"
  },
  {
    "id": "e022",
    "phase": "pregnancy",
    "text": "Подруги не одобряют ребёнка",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "support"
  },
  {
    "id": "e023",
    "phase": "relations",
    "text": "Подруги не одобряют парня",
    "sample": true,
    "group": "friendsAgainst",
    "retired": false,
    "category": "support"
  },
  {
    "id": "e024",
    "phase": "pregnancy",
    "text": "Парень сомневается в ребёнке",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "pregnancy-news"
  },
  {
    "id": "e025",
    "phase": "pregnancy",
    "text": "Родители парня против ребёнка",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "his-family"
  },
  {
    "id": "e026",
    "phase": "pregnancy",
    "text": "Родители парня не верят в беременность",
    "sample": false,
    "retired": false,
    "category": "his-family"
  },
  {
    "id": "e027",
    "phase": "pregnancy",
    "text": "Сомневаются, оставлять ли ребёнка",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "pregnancy-news"
  },
  {
    "id": "e028",
    "phase": "pregnancy",
    "text": "Я рада, что внутри меня ребёнок",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "pregnancy-news"
  },
  {
    "id": "e029",
    "phase": "pregnancy",
    "text": "Первое УЗИ с мамой",
    "sample": true,
    "group": "first-ultrasound",
    "retired": false,
    "category": "health"
  },
  {
    "id": "e030",
    "phase": "pregnancy",
    "text": "Первый скрининг с парнем",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "health"
  },
  {
    "id": "e031",
    "phase": "relations",
    "text": "Переехала к парню (и к его маме)",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "relationship"
  },
  {
    "id": "e032",
    "phase": "pregnancy",
    "text": "Плохо себя чувствует и уходит с учёбы в академ",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "school"
  },
  {
    "id": "e033",
    "phase": "relations",
    "text": "ЭТО НЕ ТОТ ПАРЕНЬ, с которым мы раньше встречались",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "relationship"
  },
  {
    "id": "e034",
    "phase": "pregnancy",
    "text": "Рад кто-то из близких, кроме родителей",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "support"
  },
  {
    "id": "e035",
    "phase": "relations",
    "text": "Парень обманывает и тусуется с другими девушками",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "behavior"
  },
  {
    "id": "e036",
    "phase": "relations",
    "text": "Поругалась с парнем и вернулась к родителям",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "relationship"
  },
  {
    "id": "e037",
    "phase": "relations",
    "text": "Я всё равно люблю его",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "relationship"
  },
  {
    "id": "e038",
    "phase": "pregnancy",
    "text": "Выпадают волосы / проблемы со здоровьем",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "health"
  },
  {
    "id": "e039",
    "phase": "pregnancy",
    "text": "Хочу мальчика, потому что на девочку много тратиться",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "preparation"
  },
  {
    "id": "e040",
    "phase": "relations",
    "text": "Парень вернулся просить прощения",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "relationship"
  },
  {
    "id": "e041",
    "phase": "relations",
    "text": "Снова съехались с парнем",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "relationship"
  },
  {
    "id": "e042",
    "phase": "relations",
    "text": "Подруга не поддерживает решение сойтись",
    "sample": false,
    "group": "friendsAgainst",
    "retired": false,
    "category": "support"
  },
  {
    "id": "e043",
    "phase": "relations",
    "text": "Ругаемся с парнем, отношения не получаются опять",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "relationship"
  },
  {
    "id": "e044",
    "phase": "pregnancy",
    "text": "Скорая после нервов",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "health"
  },
  {
    "id": "e045",
    "phase": "pregnancy",
    "text": "Угроза выкидыша",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "health"
  },
  {
    "id": "e046",
    "phase": "pregnancy",
    "text": "Кладут на сохранение",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "health"
  },
  {
    "id": "e047",
    "phase": "pregnancy",
    "text": "Работает беременная",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "boyfriend"
  },
  {
    "id": "e048",
    "phase": "relations",
    "text": "Предложение до родов",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "relationship"
  },
  {
    "id": "e050",
    "phase": "relations",
    "text": "Поссорилась с матерью парня и снова уехала домой",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "his-family"
  },
  {
    "id": "e051",
    "phase": "pregnancy",
    "text": "Второй скрининг с парнем",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "health"
  },
  {
    "id": "e052",
    "phase": "pregnancy",
    "text": "Гендер-пати!",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "preparation"
  },
  {
    "id": "e053",
    "phase": "pregnancy",
    "text": "Мальчик",
    "sample": true,
    "group": "sex",
    "retired": false,
    "category": "preparation"
  },
  {
    "id": "e054",
    "phase": "pregnancy",
    "text": "Девочка",
    "sample": false,
    "group": "sex",
    "retired": false,
    "category": "preparation"
  },
  {
    "id": "e055",
    "phase": "pregnancy",
    "text": "Отец ребёнка не пришёл на гендер-пати",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "preparation"
  },
  {
    "id": "e056",
    "phase": "relations",
    "text": "Парень уходит в армию",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "boyfriend"
  },
  {
    "id": "e057",
    "phase": "pregnancy",
    "text": "Купила новую коляску",
    "sample": false,
    "group": "stroller",
    "retired": false,
    "category": "preparation"
  },
  {
    "id": "e058",
    "phase": "pregnancy",
    "text": "Купила б/у коляску",
    "sample": false,
    "group": "stroller",
    "retired": false,
    "category": "preparation"
  },
  {
    "id": "e060",
    "phase": "pregnancy",
    "text": "Третий скрининг с парнем",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "health"
  },
  {
    "id": "e061",
    "phase": "relations",
    "text": "Уехал на вахту",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "boyfriend"
  },
  {
    "id": "e062",
    "phase": "relations",
    "text": "Парень ЕБЛАН",
    "sample": true,
    "group": null,
    "retired": false,
    "category": "behavior"
  },
  {
    "id": "e063",
    "phase": "final",
    "text": "У меня схватки, еду рожать",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "birth"
  },
  {
    "id": "e064",
    "phase": "final",
    "text": "Шашлычок родился",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "birth"
  },
  {
    "id": "e065",
    "phase": "final",
    "text": "Не до конца осознаю, что я мама",
    "sample": false,
    "group": "realization",
    "retired": false,
    "category": "after-birth"
  },
  {
    "id": "e066",
    "phase": "final",
    "text": "Как только увидела ребёнка, сразу поняла, что я мама",
    "sample": false,
    "group": "realization",
    "retired": false,
    "category": "after-birth"
  },
  {
    "id": "e067",
    "phase": "final",
    "text": "Парень пришёл на выписку",
    "sample": false,
    "group": "discharge",
    "retired": false,
    "category": "birth"
  },
  {
    "id": "e068",
    "phase": "final",
    "text": "Парень не пришёл на выписку",
    "sample": false,
    "group": "discharge",
    "retired": false,
    "category": "birth"
  },
  {
    "id": "e069",
    "phase": "final",
    "text": "Все рады ребёнку",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "after-birth"
  },
  {
    "id": "e070",
    "phase": "final",
    "text": "Наставление в конце",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "after-birth"
  },
  {
    "id": "e071",
    "phase": "intro",
    "text": "Парень пока не планирует работать",
    "sample": false,
    "group": "unemployed",
    "retired": false,
    "category": "boyfriend"
  },
  {
    "id": "e072",
    "phase": "pregnancy",
    "text": "Расстались — и тут две полоски",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "pregnancy-news"
  },
  {
    "id": "e073",
    "phase": "relations",
    "text": "Спалила переписку",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "behavior"
  },
  {
    "id": "e074",
    "phase": "relations",
    "text": "«После родов он изменится»",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "relationship"
  },
  {
    "id": "e075",
    "phase": "relations",
    "text": "Две мамы выясняют отношения за молодых",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "his-family"
  },
  {
    "id": "e076",
    "phase": "relations",
    "text": "Обещал устроиться — действительно устроился",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "boyfriend"
  },
  {
    "id": "e079",
    "phase": "intro",
    "text": "Многодетная семья",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "family"
  },
  {
    "id": "e080",
    "phase": "relations",
    "text": "Родители парня против девушки",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "his-family"
  },
  {
    "id": "e081",
    "phase": "relations",
    "text": "Родители девушки против парня",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "support"
  },
  {
    "id": "e082",
    "phase": "intro",
    "text": "Родители парня пьют",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "his-family"
  },
  {
    "id": "e083",
    "phase": "intro",
    "text": "Родители девушки пьют",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "family"
  },
  {
    "id": "e084",
    "phase": "relations",
    "text": "Решили съехаться до беременности",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "meeting"
  },
  {
    "id": "e085",
    "phase": "pregnancy",
    "text": "Парень не верит в беременность",
    "sample": false,
    "retired": false,
    "category": "pregnancy-news"
  },
  {
    "id": "e086",
    "phase": "pregnancy",
    "text": "Хочет для ребёнка всё новое",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "preparation"
  },
  {
    "id": "e087",
    "phase": "intro",
    "text": "Мама сама родила в 16",
    "sample": false,
    "group": null,
    "retired": false,
    "category": "family"
  },
  {
    "id": "e088",
    "text": "Родители развелись",
    "sample": false,
    "phase": "intro",
    "category": "family"
  },
  {
    "id": "e089",
    "text": "Плохие отношения с отчимом",
    "sample": false,
    "phase": "intro",
    "category": "family",
    "group": "stepfather"
  },
  {
    "id": "e090",
    "text": "Хорошие отношения с отчимом",
    "sample": false,
    "phase": "intro",
    "category": "family",
    "group": "stepfather"
  },
  {
    "id": "e091",
    "text": "Сбегает из дома",
    "sample": false,
    "phase": "intro",
    "category": "family"
  },
  {
    "id": "e092",
    "text": "Познакомились в соцсетях",
    "sample": false,
    "phase": "intro",
    "category": "meeting"
  },
  {
    "id": "e093",
    "text": "Ебанутая малолетка",
    "sample": false,
    "phase": "intro",
    "category": "behavior"
  },
  {
    "id": "e094",
    "text": "«Зачем он тебе нужен, найдёшь лучше»",
    "sample": false,
    "phase": "intro",
    "category": "support"
  }
];
// Render already-dealt rooms until their 24-hour expiry; never draw these again.
const LEGACY_EVENTS=[
  {
    "id": "e007",
    "phase": "intro",
    "text": "Подружки со школы",
    "sample": true,
    "group": null,
    "retired": true,
    "category": "legacy"
  },
  {
    "id": "e010",
    "phase": "intro",
    "text": "Парень — сосед / живёт рядом",
    "sample": false,
    "group": null,
    "retired": true,
    "category": "legacy"
  },
  {
    "id": "e049",
    "phase": "relations",
    "text": "Отец девушки пошёл говорить с парнем",
    "sample": false,
    "group": null,
    "retired": true,
    "category": "legacy"
  },
  {
    "id": "e059",
    "phase": "relations",
    "text": "Друг убедил парня НЕ бросать ребёнка",
    "sample": false,
    "group": null,
    "retired": true,
    "category": "legacy"
  },
  {
    "id": "e077",
    "phase": "pregnancy",
    "text": "Первое УЗИ с парнем",
    "sample": false,
    "group": "first-ultrasound",
    "retired": true,
    "category": "legacy"
  },
  {
    "id": "e078",
    "phase": "pregnancy",
    "text": "Первое УЗИ одна",
    "sample": false,
    "group": "first-ultrasound",
    "retired": true,
    "category": "legacy"
  }
];
function linesFor(n=5){return [...Array.from({length:n},(_,r)=>Array.from({length:n},(_,c)=>r*n+c)),...Array.from({length:n},(_,c)=>Array.from({length:n},(_,r)=>r*n+c)),Array.from({length:n},(_,i)=>i*(n+1)),Array.from({length:n},(_,i)=>(i+1)*(n-1))]}
const LINES=linesFor();
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuffled(a,rand){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}

function makeBoards(seed,size=5){
 if(![4,5].includes(size))throw Error('Размер поля — 4 или 5');
 const random=rng(seed),used=new Map(),all=[];
 const doubled=new Set(size===5?CATEGORIES.filter(c=>c.id!=='birth').map(c=>c.id):shuffled(CATEGORIES.filter(c=>!['birth','after-birth'].includes(c.id)),random).slice(0,3).map(c=>c.id));
 for(let p=0;p<5;p++){
  const chosen=[],groups=new Set();
  for(const category of CATEGORIES){
   const n=doubled.has(category.id)?2:1;
   const pool=shuffled(EVENTS.filter(e=>e.category===category.id),random).sort((a,b)=>(used.get(a.id)||0)-(used.get(b.id)||0));
   let count=0;
   for(const e of pool){
    if(e.group&&groups.has(e.group))continue;
    chosen.push(e.id);if(e.group)groups.add(e.group);
    if(++count===n)break;
   }
   if(count!==n)throw Error('Недостаточно событий: '+category.id);
  }
  chosen.forEach(id=>used.set(id,(used.get(id)||0)+1));
  all.push(shuffled(chosen,random));
 }
 return all;
}
export {EVENTS,LEGACY_EVENTS,CATEGORIES,LINES,linesFor,makeBoards};
