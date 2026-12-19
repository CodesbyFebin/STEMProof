import {mkdir,readdir,readFile,writeFile,cp,rm} from 'node:fs/promises';
import {stripTypeScriptTypes} from 'node:module';
await rm('dist',{recursive:true,force:true});await mkdir('dist',{recursive:true});
await cp('public','dist',{recursive:true});
for(const file of await readdir('src'))if(file.endsWith('.ts'))await writeFile('dist/'+file.replace(/\.ts$/,'.js'),stripTypeScriptTypes(await readFile('src/'+file,'utf8'),{mode:'strip'}));
await cp('docs','dist/docs',{recursive:true});
console.log('Built dist/ — no runtime dependencies');
