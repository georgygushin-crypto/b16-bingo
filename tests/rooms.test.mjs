import {test} from 'node:test';import assert from 'node:assert/strict';import {api} from '../src/server.mjs';import {database} from '../scripts/local-db.mjs';import {makeBoards,EVENTS} from '../src/core.mjs';
const env={DB:database()};
async function call(path='',body,token){const r=await api(new Request('https://b16.test/api/rooms'+path,{method:body===undefined?'GET':'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})}),env);return {status:r.status,...await r.json()}}
test('capacity, concurrent marks, scores, reconnect, authorization, rounds',async()=>{
 const host=await call('',{name:'Георгий'});assert.equal(host.status,201);const path='/'+host.code;
 const joins=await Promise.all(Array.from({length:5},(_,i)=>call(path+'/join',{name:'Гость '+i})));assert.equal(joins.filter(x=>x.status===200).length,4);assert.equal(joins.filter(x=>x.status===409).length,1);const players=[host,...joins.filter(x=>x.status===200)];assert.equal(new Set(players.map(x=>x.board.join(','))).size,5);
 assert.equal((await call(path)).status,401);assert.equal((await call(path+'/mark',{cell:0,checked:true,round:1},'fake')).status,401);
 for(let cell=0;cell<5;cell++)await Promise.all(players.map(p=>call(path+'/mark',{cell,checked:true,round:1},p.token)));
 let x=await call(path,undefined,host.token);assert(x.players.every(p=>p.bingos===1));assert.equal(x.feed.filter(e=>e.text.includes('БИНГО')).length,5);assert(!JSON.stringify(x).includes('"key"'));assert(!JSON.stringify(x).includes('"token"'));
 const guest=players[1];assert.deepEqual((await call(path,undefined,guest.token)).marks,[0,1,2,3,4]);assert.equal((await call(path+'/join',{name:'again'},guest.token)).self,guest.self);
 await call(path+'/mark',{cell:0,checked:false,round:1},guest.token);x=await call(path,undefined,host.token);assert.equal(x.players.find(p=>p.id===guest.self).bingos,0);assert.equal(x.players.find(p=>p.id===host.self).bingos,1);
 assert.equal((await call(path+'/rename',{name:'Георгий'},guest.token)).status,409);assert.equal((await call(path+'/rename',{name:'Саша'},guest.token)).status,200);assert.equal((await call(path+'/round',{round:1},guest.token)).status,403);
 x=await call(path+'/round',{round:1},host.token);assert.equal(x.round,2);assert(x.players.every(p=>p.bingos===0));assert.equal((await call(path+'/mark',{cell:0,checked:true,round:1},guest.token)).status,409);
 assert.equal((await call(path+'/leave',{},host.token)).status,200);assert.equal((await call(path,undefined,host.token)).status,401);assert.equal((await call(path+'/join',{name:'Новый'})).players.length,5);
});
test('twelve lines, no duplicated bingo for repeated write',async()=>{const p=await call('',{name:'Линии'}),path='/'+p.code;for(let cell=0;cell<25;cell++)await call(path+'/mark',{cell,checked:true,round:1},p.token);let x=await call(path,undefined,p.token);assert.equal(x.players[0].bingos,12);const n=x.feed.length;await call(path+'/mark',{cell:24,checked:true,round:1},p.token);assert.equal((await call(path,undefined,p.token)).feed.length,n)});
test('1000 deals preserve card size and exclusive choices',()=>{for(let seed=0;seed<1000;seed++)for(const b of makeBoards(seed)){assert.equal(new Set(b).size,25);const g=b.map(id=>EVENTS.find(e=>e.id===id).group).filter(Boolean);assert.equal(new Set(g).size,g.length)}});

test('chat, spectator boards, authorization, dissolution and expiry',async()=>{
 const h=await call('',{name:'Хозяин'}),path='/'+h.code,g=await call(path+'/join',{name:'Гость'});
 assert(h.expires-Date.now()<=86400000);assert.equal(h.size,5);
 const id=crypto.randomUUID(),text='<img src=x onerror=alert(1)> Привет';
 assert.equal((await call(path+'/chat',{id,text})).status,401);
 const sent=await call(path+'/chat',{id,text},g.token);assert.equal(sent.chat.length,1);assert.equal(sent.chat[0].text,text);
 assert.equal((await call(path+'/chat',{id,text},g.token)).chat.length,1);
 assert.equal((await call(path+'/chat',{id:crypto.randomUUID(),text:'x'.repeat(501)},g.token)).status,400);
 const v=await call(path,undefined,h.token);assert.deepEqual(v.players.find(p=>p.id===g.self).board,g.board);
 await call(path+'/mark',{cell:24,checked:true,round:1,player:h.self},g.token);
 const v2=await call(path,undefined,h.token);assert.deepEqual(v2.marks,[]);assert.deepEqual(v2.players.find(p=>p.id===g.self).marks,[24]);
 assert.equal((await call(path+'/mark',{cell:25,checked:true,round:1},g.token)).status,400);
 const another=await call('',{name:'Другие'});assert.equal((await call('/'+another.code+'/chat',{id:crypto.randomUUID(),text:'Нельзя'},g.token)).status,401);
 assert.equal((await call(path+'/dissolve',{},g.token)).status,403);
 assert.equal((await call(path+'/dissolve',{},h.token)).status,200);assert.equal((await call(path,undefined,g.token)).status,404);assert.equal((await call(path+'/join',{name:'Поздно'})).status,404);
 const exp=await call('',{name:'Истёкшая'});const row=await env.DB.prepare('SELECT data,revision FROM rooms WHERE code=?').bind(exp.code).first();const data=JSON.parse(row.data);data.expires=Date.now()-1;await env.DB.prepare('UPDATE rooms SET data=?,revision=revision+1 WHERE code=? AND revision=?').bind(JSON.stringify(data),exp.code,row.revision).run();assert.equal((await call('/'+exp.code,undefined,exp.token)).status,410);
});
