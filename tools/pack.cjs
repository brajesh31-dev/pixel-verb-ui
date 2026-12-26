'use strict';
// Construct a code-only GitHub Packages distribution from actual registered modules.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..'),out=path.join(root,'.dist'),pkgDir=path.join(out,'package'),registry=JSON.parse(fs.readFileSync(path.join(root,'target.json'))),source=JSON.parse(fs.readFileSync(path.join(root,'package.json')));
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(path.join(pkgDir,'controls'),{recursive:true});
for(const item of registry.components){assert.match(item.id,/^[a-z][a-z0-9-]+$/);const name='controls/'+item.id+'.js';fs.copyFileSync(path.join(root,name),path.join(pkgDir,name));}
for(const f of ['LICENSE','README.md'])fs.copyFileSync(path.join(root,f),path.join(pkgDir,f));
const manifest={name:source.name,version:source.version,type:'module',description:source.description,license:'MIT',repository:source.repository,homepage:source.homepage,exports:Object.fromEntries(registry.components.map(c=>['./'+c.id,'./controls/'+c.id+'.js'])),files:['controls','LICENSE','README.md'],publishConfig:{registry:'https://npm.pkg.github.com',access:'public'}};
assert.equal(Object.keys(manifest.exports).length,registry.components.length);fs.writeFileSync(path.join(pkgDir,'package.json'),JSON.stringify(manifest,null,2)+'\n');
const result=cp.spawnSync('npm',['pack','--offline','--ignore-scripts','--json','--pack-destination',out,'--cache',path.join(out,'npm-cache')],{cwd:pkgDir,encoding:'utf8'});if(result.status!==0)throw Error(result.stderr);const packed=JSON.parse(result.stdout)[0];
const expected=['LICENSE','README.md','package.json',...registry.components.map(c=>'controls/'+c.id+'.js')].sort();assert.deepEqual(packed.files.map(f=>f.path).sort(),expected);
const archive=path.join(out,packed.filename);assert.ok(fs.statSync(archive).size>0);console.log('PASS code-only archive',registry.components.length,'controls',packed.filename);
