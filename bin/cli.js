#!/usr/bin/env node
import {catalog,install,targets} from '../src/core.js';
const [command,...args]=process.argv.slice(2);
const help=`Rules Forge\n  rules-forge list\n  rules-forge init --template python,pytest --agent claude,codex [--dir .] [--dry-run]\nAgents: ${Object.keys(targets).join(', ')}\nExisting files are never overwritten.`;
try{if(!command||command==='--help'||command==='help'){console.log(help);}else if(command==='list'){if(args.length)throw Error('list takes no flags');for(const t of catalog)console.log(`${t.id}\t${t.title}`);}else if(command==='init'){
 const opts={ids:[],agents:[],dir:'.',dryRun:false};for(let i=0;i<args.length;i++){const a=args[i];if(a==='--dry-run'){opts.dryRun=true;continue;}const key={'--template':'ids','--agent':'agents','--dir':'dir'}[a];if(!key||!args[i+1]||args[i+1].startsWith('--'))throw Error('Invalid argument: '+a);const value=args[++i];opts[key]=key==='dir'?value:value.split(',').filter(Boolean);}
 for(const result of await install(opts))console.log(opts.dryRun?`--- ${result.path} ---\n${result.content}`:`Created ${result.path}`);
}else throw Error('Unknown command: '+command);}catch(e){console.error(e.message);process.exitCode=1;}
