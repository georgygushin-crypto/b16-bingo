import {linesFor,makeBoards} from './core.mjs';
const token=()=>crypto.randomUUID()+crypto.randomUUID();
const hash=async t=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))).map(x=>x.toString(16).padStart(2,'0')).join('');
const json=(v,status=200)=>Response.json(v,{status,headers:{'Cache-Control':'no-store'}});
const fail=(message,status=400)=>{throw Object.assign(Error(message),{status})};
const nameOf=n=>{if(typeof n!=='string')fail('Введи имя.');n=n.trim().normalize('NFC');if(n.length<1||n.length>24||/[\x00-\x1f\x7f]/.test(n))fail('Имя — от 1 до 24 символов.');return n};
const count=(m,n=5)=>linesFor(n).filter(l=>l.every(i=>m.includes(i))).length;
const seed=()=>crypto.getRandomValues(new Uint32Array(1))[0];
function view(r,p,rev){const size=Math.sqrt(r.boards[0].length);return {code:r.code,revision:rev,round:r.round,size,self:p.id,host:r.host===p.id,board:r.boards[p.slot],marks:p.marks,players:r.players.map(x=>({id:x.id,name:x.name,slot:x.slot,bingos:count(x.marks,size),marked:x.marks.length,board:r.boards[x.slot],marks:x.marks})),feed:r.feed,chat:r.chat||[],expires:r.expires}}
function event(r,text){r.seq++;r.feed.push({id:r.seq,text});r.feed=r.feed.slice(-30)}
export async function api(request,env){
 try {
 const u=new URL(request.url),path=u.pathname;
 if(!['GET','POST'].includes(request.method))return json({error:'Метод недоступен'},405);
 if(request.method==='POST'&&request.headers.get('Origin')&&request.headers.get('Origin')!==u.origin)return json({error:'Чужой источник запроса'},403);
 let body={};if(request.method==='POST'){if(!request.headers.get('Content-Type')?.includes('application/json'))fail('Нужен JSON',415);const raw=await request.text();if(raw.length>2048)fail('Слишком большой запрос',413);try{body=JSON.parse(raw)}catch{fail('Ошибка запроса')}if(!body||Array.isArray(body)||typeof body!=='object')fail('Ошибка запроса')}
 const db=env.DB.withSession?env.DB.withSession('first-primary'):env.DB;
 if(path==='/api/rooms'&&request.method==='POST'){
 const size=body.size===undefined?5:body.size;if(![4,5].includes(size))fail('Размер поля — 4 или 5');
 const name=nameOf(body.name),secret=token(),key=await hash(secret),code=crypto.randomUUID().replaceAll('-','').slice(0,10).toUpperCase();const p={id:crypto.randomUUID(),name,key,slot:0,marks:[]};const r={code,host:p.id,round:1,boards:makeBoards(seed(),size),players:[p],seq:0,feed:[],chat:[],created:Date.now(),expires:Math.floor((Date.now()+86400000)/60000)*60000};
 await db.prepare('INSERT INTO rooms(code,data,revision,expires) VALUES(?,?,0,?)').bind(code,JSON.stringify(r),r.expires).run();return json({...view(r,p,0),token:secret},201);
 }
 const match=path.match(/^\/api\/rooms\/([A-F0-9]{10})(?:\/(join|mark|rename|round|leave|chat|dissolve))?$/);if(!match)return json({error:'Комната не найдена'},404);
 const [,code,action]=match;if((!action&&request.method!=='GET')||(action&&request.method!=='POST'))fail('Метод недоступен',405);
 const auth=request.headers.get('Authorization')?.replace(/^Bearer /,'');const key=auth?await hash(auth):null;
 const newSecret=action==='join'?token():null,newKey=newSecret?await hash(newSecret):null,newId=crypto.randomUUID();
 for(let attempt=0;attempt<12;attempt++){
 const row=await db.prepare('SELECT data,revision FROM rooms WHERE code=?').bind(code).first();if(!row)fail('Комната не найдена или уже удалена. Проверь код.',404);const r=JSON.parse(row.data);r.chat??=[];const size=Math.sqrt(r.boards[0].length);if(r.expires<Date.now())fail('Срок комнаты закончился. Создай новую.',410);
 let p=r.players.find(x=>x.key===key);
 if(!action){if(!p)fail('Войди в комнату под своим именем.',401);return json(view(r,p,row.revision))}
 if(action==='join'){
 if(p)return json(view(r,p,row.revision));const name=nameOf(body.name);if(r.players.length>=5)fail('В комнате уже пять игроков.',409);if(r.players.some(x=>x.name.toLocaleLowerCase('ru')===name.toLocaleLowerCase('ru')))fail('Это имя уже занято.',409);const slot=[0,1,2,3,4].find(i=>!r.players.some(x=>x.slot===i));p={id:newId,name,key:newKey,slot,marks:[]};r.players.push(p);event(r,name+' присоединился к игре');
 }else{
 if(!p)fail('Войди в комнату под своим именем.',401);
 if(action==='dissolve'){if(r.host!==p.id)fail('Комнату распускает её создатель.',403);const deleted=await db.prepare('DELETE FROM rooms WHERE code=? AND revision=?').bind(code,row.revision).run();if(deleted.meta.changes)return json({ok:true});continue;}
 if(action==='mark'){
 if(body.round!==r.round)fail('Начался новый выпуск. Обновляю карточку.',409);if(!Number.isInteger(body.cell)||body.cell<0||body.cell>=size*size||typeof body.checked!=='boolean')fail('Неверная клетка');
 const before=count(p.marks,size),set=new Set(p.marks);body.checked?set.add(body.cell):set.delete(body.cell);p.marks=[...set].sort((a,b)=>a-b);const after=count(p.marks,size);if(after>before)event(r,p.name+': БИНГО! Всего '+after);if(after<before)event(r,p.name+': отметка исправлена, бинго '+after);
  }else if(action==='chat'){
 const text=typeof body.text==='string'?body.text.trim().normalize('NFC'):'';
 if(!text||text.length>500||/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(text))fail('Сообщение — от 1 до 500 символов.');
 if(typeof body.id!=='string'||!/^[a-f0-9-]{36}$/.test(body.id))fail('Неверный номер сообщения');
 if(r.chat.some(m=>m.id===body.id&&m.author===p.id))return json(view(r,p,row.revision));
 if(r.chat.length>=1000)fail('Чат заполнен: 1000 сообщений. Создайте новую комнату.',409);
 const last=r.chat.findLast(m=>m.author===p.id);if(last&&Date.now()-last.at<1000)fail('Подожди секунду перед следующим сообщением.',429);
 r.chat.push({id:body.id,author:p.id,name:p.name,text,at:Date.now()});
 }else if(action==='rename'){const name=nameOf(body.name);if(r.players.some(x=>x.id!==p.id&&x.name.toLocaleLowerCase('ru')===name.toLocaleLowerCase('ru')))fail('Это имя уже занято.',409);p.name=name;
 }else if(action==='round'){if(r.host!==p.id)fail('Новый выпуск начинает создатель комнаты.',403);if(body.round!==r.round)fail('Новый выпуск уже начат.',409);r.round++;r.boards=makeBoards(seed(),size);r.players.forEach(x=>x.marks=[]);event(r,'Новый выпуск: '+r.round);
 }else if(action==='leave'){r.players=r.players.filter(x=>x.id!==p.id);if(r.host===p.id)r.host=r.players[0]?.id||null;event(r,p.name+' вышел из комнаты')}
 }
 if(!r.host&&r.players.length)r.host=r.players[0].id;
 const result=await db.prepare('UPDATE rooms SET data=?,revision=revision+1 WHERE code=? AND revision=?').bind(JSON.stringify(r),code,row.revision).run();if(result.meta.changes){if(action==='leave')return json({ok:true});return json({...view(r,p,row.revision+1),...(newSecret?{token:newSecret}:{})})}
 }
 fail('Много одновременных действий. Повтори нажатие.',409);
 }catch(e){if(!e.status)console.error(e);return json({error:e.status?e.message:'Не удалось связаться с игрой. Попробуй ещё раз.'},e.status||500)}
}
export function handler(html,client){return {async fetch(request,env){const path=new URL(request.url).pathname;if(path.startsWith('/api/'))return api(request,env);if(path==='/client.js')return new Response(client,{headers:{'Content-Type':'text/javascript; charset=utf-8','Cache-Control':'no-cache'}});if(path!=='/')return new Response('Not found',{status:404});return new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'}})}}}
