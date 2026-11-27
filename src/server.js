import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {catalog,render,targets} from './core.js';
const html=await readFile(new URL('../web/index.html',import.meta.url));
const server=createServer(async(req,res)=>{try{const url=new URL(req.url,'http://127.0.0.1');res.setHeader('X-Content-Type-Options','nosniff');if(req.method!=='GET'){res.writeHead(405);return res.end();}if(url.pathname==='/'){res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(html);}res.setHeader('Content-Type','application/json; charset=utf-8');if(url.pathname==='/catalog')return res.end(JSON.stringify({catalog,targets}));if(url.pathname==='/preview')return res.end(JSON.stringify({content:await render(url.searchParams.getAll('template'),url.searchParams.get('agent'))}));res.writeHead(404);res.end('{}');}catch(e){res.writeHead(400,{'Content-Type':'application/json'});res.end(JSON.stringify({error:e.message}));}});
server.listen(4173,'127.0.0.1',()=>console.log('Rules Forge: http://127.0.0.1:4173'));
