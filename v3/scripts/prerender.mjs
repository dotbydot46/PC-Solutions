import {readFile,writeFile} from 'node:fs/promises';
import {render} from '../.ssr/entry-server.js';
const pages=["index","printing","shipping","digital","packaging","contact","privacy"];
for(const page of pages){const file=new URL('../dist/'+page+'.html',import.meta.url);const html=await readFile(file,'utf8');const root='<div id="root" data-page="'+page+'"></div>';if(!html.includes(root))throw new Error('Missing render root '+page);await writeFile(file,html.replace(root,()=>'<div id="root" data-page="'+page+'">'+render(page)+'</div>'));}
console.log('Pre-rendered '+pages.length+' directly addressable pages.');
