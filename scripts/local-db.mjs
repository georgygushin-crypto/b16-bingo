import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
export function database(path=':memory:') {
 const db=new DatabaseSync(path);
 if(!db.prepare("SELECT name FROM sqlite_master WHERE name='rooms'").get()) db.exec(readFileSync(new URL('../drizzle/0000_rooms.sql',import.meta.url),'utf8'));
 return {
  prepare(sql) {
   let args=[];
   return {
    bind(...a) {args=a;return this},
    async first() {return db.prepare(sql).get(...args)||null},
    async run() {const r=db.prepare(sql).run(...args);return {meta:{changes:Number(r.changes)}}}
   };
  }
 };
}
