import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
await mkdir('docs',{recursive:true});
const html=(await readFile('src/page.html','utf8')).replace('src="/client.js"','src="./client.js?v=4"');
let session=await readFile('src/session.js','utf8');
session=session.replace("fetch('/api/rooms'+path", "fetch('https://egmgfxpsacmiuyeivhjk.supabase.co/functions/v1/b16-game'+path");
session=session.replace("'Content-Type':'application/json',...(secret?{'Authorization':'Bearer '+secret}","'Content-Type':'application/json','apikey':'sb_publishable_CCnIvjFcgRwifCAaVOrq4A_CLzOpnxS',...(secret?{'X-B16-Token':secret}");
session=session.replace('if(!room||busy)return','if(!room||busy||document.hidden)return').replace('setInterval(poll,2000)','setInterval(poll,5000)');
await writeFile('docs/index.html',html);
await writeFile('docs/client.js',(await readFile('src/ui-parts.js','utf8'))+'\n'+session);
await writeFile('docs/.nojekyll','');
for(const file of ['server.mjs','core.mjs'])await copyFile('src/'+file,'supabase/functions/b16-game/'+file);
console.log('GitHub Pages files and Edge Function sources ready');

await (await import('esbuild')).build({entryPoints:['src/account.js'],bundle:true,minify:true,format:'iife',platform:'browser',outfile:'docs/account.js'});
