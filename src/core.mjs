const EVENTS=[
  {
    "id": "e001",
    "phase": "intro",
    "text": "Папина дочка",
    "sample": false,
    "group": null
  },
  {
    "id": "e002",
    "phase": "intro",
    "text": "Мамина дочка",
    "sample": true,
    "group": null
  },
  {
    "id": "e003",
    "phase": "intro",
    "text": "Трудные отношения с мамой",
    "sample": false,
    "group": null
  },
  {
    "id": "e004",
    "phase": "intro",
    "text": "Трудные отношения в школе из-за вызывающего внешнего вида",
    "sample": false,
    "group": null
  },
  {
    "id": "e005",
    "phase": "intro",
    "text": "Хотела стать мастером маникюра / бровистом / визажистом",
    "sample": false,
    "group": null
  },
  {
    "id": "e006",
    "phase": "intro",
    "text": "Ушла после 9 класса",
    "sample": true,
    "group": null
  },
  {
    "id": "e007",
    "phase": "intro",
    "text": "Подружки со школы",
    "sample": true,
    "group": null
  },
  {
    "id": "e008",
    "phase": "intro",
    "text": "Хочет съехать от родителей",
    "sample": false,
    "group": null
  },
  {
    "id": "e009",
    "phase": "intro",
    "text": "Хочет, чтобы её обеспечивали",
    "sample": false,
    "group": null
  },
  {
    "id": "e010",
    "phase": "intro",
    "text": "Парень — сосед / живёт рядом",
    "sample": false,
    "group": null
  },
  {
    "id": "e011",
    "phase": "intro",
    "text": "Парень отчислился / не учится",
    "sample": false,
    "group": "education"
  },
  {
    "id": "e012",
    "phase": "intro",
    "text": "Парень учится в колледже",
    "sample": false,
    "group": "education"
  },
  {
    "id": "e013",
    "phase": "intro",
    "text": "Парень хорошо зарабатывает",
    "sample": true,
    "group": null
  },
  {
    "id": "e014",
    "phase": "intro",
    "text": "Парень не работает",
    "sample": false,
    "group": null
  },
  {
    "id": "e015",
    "phase": "intro",
    "text": "Кто-то живёт в частном доме",
    "sample": true,
    "group": null
  },
  {
    "id": "e016",
    "phase": "relations",
    "text": "Парень БАБНИК",
    "sample": true,
    "group": null
  },
  {
    "id": "e017",
    "phase": "relations",
    "text": "Надо бы расстаться с парнем, но я не могу, ведь я ЖДУ РЕБЁНКА",
    "sample": true,
    "group": null
  },
  {
    "id": "e018",
    "phase": "intro",
    "text": "Первый секс через 1–3 месяца",
    "sample": false,
    "group": null
  },
  {
    "id": "e019",
    "phase": "pregnancy",
    "text": "Предохранялись, но потом забили",
    "sample": true,
    "group": null
  },
  {
    "id": "e020",
    "phase": "pregnancy",
    "text": "У него всё под контролем",
    "sample": false,
    "group": null
  },
  {
    "id": "e021",
    "phase": "pregnancy",
    "text": "Втайне ото всех сделала тест",
    "sample": false,
    "group": null
  },
  {
    "id": "e022",
    "phase": "pregnancy",
    "text": "Подруги не одобряют ребёнка",
    "sample": false,
    "group": null
  },
  {
    "id": "e023",
    "phase": "relations",
    "text": "Подруги не одобряют парня",
    "sample": true,
    "group": null
  },
  {
    "id": "e024",
    "phase": "pregnancy",
    "text": "Парень сомневается в ребёнке",
    "sample": false,
    "group": null
  },
  {
    "id": "e025",
    "phase": "pregnancy",
    "text": "Родители парня против ребёнка",
    "sample": false,
    "group": null
  },
  {
    "id": "e026",
    "phase": "pregnancy",
    "text": "Родители парня не верят в беременность",
    "sample": false,
    "group": null
  },
  {
    "id": "e027",
    "phase": "pregnancy",
    "text": "Сомневаются, оставлять ли ребёнка",
    "sample": true,
    "group": null
  },
  {
    "id": "e028",
    "phase": "pregnancy",
    "text": "Я рада, что внутри меня ребёнок",
    "sample": true,
    "group": null
  },
  {
    "id": "e029",
    "phase": "pregnancy",
    "text": "Первое УЗИ с мамой",
    "sample": true,
    "group": "first-ultrasound"
  },
  {
    "id": "e030",
    "phase": "pregnancy",
    "text": "Первый скрининг с парнем",
    "sample": true,
    "group": null
  },
  {
    "id": "e031",
    "phase": "relations",
    "text": "Переехала к парню (и к его маме)",
    "sample": true,
    "group": null
  },
  {
    "id": "e032",
    "phase": "pregnancy",
    "text": "Плохо себя чувствует и уходит с учёбы в академ",
    "sample": false,
    "group": null
  },
  {
    "id": "e033",
    "phase": "relations",
    "text": "ЭТО НЕ ТОТ ПАРЕНЬ, с которым мы раньше встречались",
    "sample": false,
    "group": null
  },
  {
    "id": "e034",
    "phase": "pregnancy",
    "text": "Крёстная / тётя / подруга мамы обрадовалась беременности",
    "sample": false,
    "group": null
  },
  {
    "id": "e035",
    "phase": "relations",
    "text": "Парень обманывает и тусуется с другими девушками",
    "sample": true,
    "group": null
  },
  {
    "id": "e036",
    "phase": "relations",
    "text": "Поругалась с парнем и вернулась к родителям",
    "sample": false,
    "group": null
  },
  {
    "id": "e037",
    "phase": "relations",
    "text": "Я всё равно люблю его",
    "sample": true,
    "group": null
  },
  {
    "id": "e038",
    "phase": "pregnancy",
    "text": "Выпадают волосы / проблемы со здоровьем",
    "sample": false,
    "group": null
  },
  {
    "id": "e039",
    "phase": "pregnancy",
    "text": "Хочу мальчика, потому что на девочку много тратиться",
    "sample": false,
    "group": null
  },
  {
    "id": "e040",
    "phase": "relations",
    "text": "Парень вернулся просить прощения",
    "sample": true,
    "group": null
  },
  {
    "id": "e041",
    "phase": "relations",
    "text": "Снова съехались с парнем",
    "sample": false,
    "group": null
  },
  {
    "id": "e042",
    "phase": "relations",
    "text": "Подруга не поддерживает решение сойтись",
    "sample": false,
    "group": null
  },
  {
    "id": "e043",
    "phase": "relations",
    "text": "Ругаемся с парнем, отношения не получаются опять",
    "sample": true,
    "group": null
  },
  {
    "id": "e044",
    "phase": "pregnancy",
    "text": "Скорая после нервов",
    "sample": true,
    "group": null
  },
  {
    "id": "e045",
    "phase": "pregnancy",
    "text": "Угроза выкидыша",
    "sample": true,
    "group": null
  },
  {
    "id": "e046",
    "phase": "pregnancy",
    "text": "Кладут на сохранение",
    "sample": true,
    "group": null
  },
  {
    "id": "e047",
    "phase": "pregnancy",
    "text": "Работает беременная",
    "sample": true,
    "group": null
  },
  {
    "id": "e048",
    "phase": "relations",
    "text": "Предложение до родов",
    "sample": true,
    "group": null
  },
  {
    "id": "e049",
    "phase": "relations",
    "text": "Отец девушки пошёл говорить с парнем",
    "sample": false,
    "group": null
  },
  {
    "id": "e050",
    "phase": "relations",
    "text": "Поссорилась с матерью парня и снова уехала домой",
    "sample": false,
    "group": null
  },
  {
    "id": "e051",
    "phase": "pregnancy",
    "text": "Второй скрининг с парнем",
    "sample": false,
    "group": null
  },
  {
    "id": "e052",
    "phase": "pregnancy",
    "text": "Гендер-пати!",
    "sample": false,
    "group": null
  },
  {
    "id": "e053",
    "phase": "pregnancy",
    "text": "Мальчик",
    "sample": true,
    "group": "sex"
  },
  {
    "id": "e054",
    "phase": "pregnancy",
    "text": "Девочка",
    "sample": false,
    "group": "sex"
  },
  {
    "id": "e055",
    "phase": "pregnancy",
    "text": "Отец ребёнка не пришёл на гендер-пати",
    "sample": false,
    "group": null
  },
  {
    "id": "e056",
    "phase": "relations",
    "text": "Парень уходит в армию",
    "sample": false,
    "group": null
  },
  {
    "id": "e057",
    "phase": "pregnancy",
    "text": "Купила новую коляску",
    "sample": false,
    "group": "stroller"
  },
  {
    "id": "e058",
    "phase": "pregnancy",
    "text": "Купила б/у коляску",
    "sample": false,
    "group": "stroller"
  },
  {
    "id": "e059",
    "phase": "relations",
    "text": "Друг убедил парня НЕ бросать ребёнка",
    "sample": false,
    "group": null
  },
  {
    "id": "e060",
    "phase": "pregnancy",
    "text": "Третий скрининг с парнем",
    "sample": false,
    "group": null
  },
  {
    "id": "e061",
    "phase": "relations",
    "text": "Парень обманул и уехал на вахту",
    "sample": false,
    "group": null
  },
  {
    "id": "e062",
    "phase": "relations",
    "text": "Парень ЕБЛАН",
    "sample": true,
    "group": null
  },
  {
    "id": "e063",
    "phase": "final",
    "text": "У меня схватки, еду рожать",
    "sample": false,
    "group": null
  },
  {
    "id": "e064",
    "phase": "final",
    "text": "Шашлычок родился",
    "sample": false,
    "group": null
  },
  {
    "id": "e065",
    "phase": "final",
    "text": "Не до конца осознаю, что я мама",
    "sample": false,
    "group": "realization"
  },
  {
    "id": "e066",
    "phase": "final",
    "text": "Как только увидела ребёнка, сразу поняла, что я мама",
    "sample": false,
    "group": "realization"
  },
  {
    "id": "e067",
    "phase": "final",
    "text": "Парень пришёл на выписку",
    "sample": false,
    "group": "discharge"
  },
  {
    "id": "e068",
    "phase": "final",
    "text": "Парень не пришёл на выписку",
    "sample": false,
    "group": "discharge"
  },
  {
    "id": "e069",
    "phase": "final",
    "text": "Все рады ребёнку",
    "sample": false,
    "group": null
  },
  {
    "id": "e070",
    "phase": "final",
    "text": "Всем девчонкам: много раз обдумайте ситуацию с ребёнком, это всё не шутки",
    "sample": false,
    "group": null
  },
  {
    "id": "e071",
    "phase": "intro",
    "text": "Парень пока не планирует работать",
    "sample": false,
    "group": null
  },
  {
    "id": "e072",
    "phase": "pregnancy",
    "text": "Расстались — и тут две полоски",
    "sample": false,
    "group": null
  },
  {
    "id": "e073",
    "phase": "relations",
    "text": "Спалила переписку",
    "sample": false,
    "group": null
  },
  {
    "id": "e074",
    "phase": "relations",
    "text": "«После родов он изменится»",
    "sample": false,
    "group": null
  },
  {
    "id": "e075",
    "phase": "relations",
    "text": "Две мамы выясняют отношения за молодых",
    "sample": false,
    "group": null
  },
  {
    "id": "e076",
    "phase": "relations",
    "text": "Обещал устроиться — действительно устроился",
    "sample": false,
    "group": null
  },
  {
    "id": "e077",
    "phase": "pregnancy",
    "text": "Первое УЗИ с парнем",
    "sample": false,
    "group": "first-ultrasound"
  },
  {
    "id": "e078",
    "phase": "pregnancy",
    "text": "Первое УЗИ одна",
    "sample": false,
    "group": "first-ultrasound"
  },
  {
    "id": "e079",
    "phase": "intro",
    "text": "Многодетная семья",
    "sample": false,
    "group": null
  },
  {
    "id": "e080",
    "phase": "relations",
    "text": "Родители парня против девушки",
    "sample": false,
    "group": null
  },
  {
    "id": "e081",
    "phase": "relations",
    "text": "Родители девушки против парня",
    "sample": false,
    "group": null
  },
  {
    "id": "e082",
    "phase": "intro",
    "text": "Родители парня пьют",
    "sample": false,
    "group": null
  },
  {
    "id": "e083",
    "phase": "intro",
    "text": "Родители девушки пьют",
    "sample": false,
    "group": null
  },
  {
    "id": "e084",
    "phase": "relations",
    "text": "Решили съехаться до беременности",
    "sample": false,
    "group": null
  },
  {
    "id": "e085",
    "phase": "pregnancy",
    "text": "Парень не верит в беременность",
    "sample": false,
    "group": null
  },
  {
    "id": "e086",
    "phase": "pregnancy",
    "text": "Хочет для ребёнка всё новое",
    "sample": false,
    "group": null
  },
  {
    "id": "e087",
    "phase": "intro",
    "text": "Мама сама родила в 16",
    "sample": false,
    "group": null
  }
];
function linesFor(n=5){return [...Array.from({length:n},(_,r)=>Array.from({length:n},(_,c)=>r*n+c)),...Array.from({length:n},(_,c)=>Array.from({length:n},(_,r)=>r*n+c)),Array.from({length:n},(_,i)=>i*(n+1)),Array.from({length:n},(_,i)=>(i+1)*(n-1))]}
const LINES=linesFor();
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuffled(a,rand){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
function makeBoards(seed){const random=rng(seed);const used=new Map();const all=[];for(let p=0;p<5;p++){const chosen=[],groups=new Set();for(const [phase,n] of [['intro',6],['relations',8],['pregnancy',8],['final',3]]){const pool=shuffled(EVENTS.filter(e=>e.phase===phase),random).sort((a,b)=>(used.get(a.id)||0)-(used.get(b.id)||0));let count=0;for(const e of pool){if(e.group&&groups.has(e.group))continue;chosen.push(e.id);if(e.group)groups.add(e.group);count++;if(count===n)break}if(count!==n)throw Error('Недостаточно событий')}chosen.forEach(id=>used.set(id,(used.get(id)||0)+1));all.push(shuffled(chosen,random))}return all}


export {EVENTS,LINES,linesFor,makeBoards};
