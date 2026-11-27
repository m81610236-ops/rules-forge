import {readFile,mkdir,writeFile,lstat,realpath} from 'node:fs/promises';
import {resolve,dirname,join,relative,sep} from 'node:path';
const base=new URL('../',import.meta.url);
export const catalog=JSON.parse(await readFile(new URL('src/catalog.json',base),'utf8'));
export const targets={claude:'CLAUDE.md',codex:'AGENTS.md',cursor:'.cursor/rules/forge.mdc',opencode:'AGENTS.md'};
export async function render(ids,agent){
 if(!Object.hasOwn(targets,agent)) throw Error('Unknown agent: '+agent);
 if(!ids.length) throw Error('Choose at least one template.');
 const parts=await Promise.all([...new Set(ids)].map(async id=>{if(!catalog.some(x=>x.id===id))throw Error('Unknown template: '+id);return readFile(new URL(`templates/${id}.md`,base),'utf8')}));
 return (agent==='cursor'?'---\ndescription: Project development rules\nalwaysApply: true\n---\n\n':'')+parts.join('\n---\n\n');
}
export async function install({ids,agents,dir='.',dryRun=false}){
 const root=await realpath(resolve(dir)); const plan=new Map();
 for(const agent of agents){const content=await render(ids,agent); const path=targets[agent];plan.set(path,content);}
 if(!plan.size)throw Error('Choose an agent.');
 if(dryRun)return [...plan].map(([path,content])=>({path,content}));
 // Preflight every target. Refuse existing files and symlinked directories.
 for(const path of plan.keys()){
  let current=root;for(const component of path.split('/').slice(0,-1)){current=join(current,component);try{const st=await lstat(current);if(!st.isDirectory()||st.isSymbolicLink())throw Error('Unsafe directory: '+current);}catch(e){if(e.code!=='ENOENT')throw e;}}
  try{await lstat(join(root,path));throw Error('Already exists: '+path+' (nothing overwritten)');}catch(e){if(e.code!=='ENOENT')throw e;}
 }
 const written=[];for(const [path,content] of plan){const dest=join(root,path);await mkdir(dirname(dest),{recursive:true});try{await writeFile(dest,content,{flag:'wx'});written.push(path);}catch(e){throw Error(`Install stopped; already written: ${written.join(', ')||'none'}; ${e.message}`);}}
 return written.map(path=>({path}));
}
