'use strict';
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..'),registry=JSON.parse(fs.readFileSync(path.join(root,'target.json'))),defaults=JSON.parse(fs.readFileSync(path.join(root,'tests/standalone-defaults.json'))),port=8790;
(async()=>{
 const server=cp.spawn('python3',['-m','http.server',String(port),'--bind','127.0.0.1'],{cwd:root,stdio:'ignore'});let browser;
 try{
  await new Promise(r=>setTimeout(r,400));browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
  for(const c of registry.components){
   assert.equal(defaults[c.id]?.tag,c.tag);
   const p=await browser.newPage({viewport:{width:390,height:740}});const errors=[],js=[];
   p.on('pageerror',e=>errors.push(String(e)));
   p.on('response',r=>{const u=new URL(r.url());if(r.status()>=400)errors.push(r.url()+' '+r.status());if(u.pathname.endsWith('.js'))js.push(u.pathname)});
   await p.goto('http://127.0.0.1:'+port+'/examples/'+c.id+'.html');
   await p.waitForFunction(tag=>customElements.get(tag),c.tag);
   assert.equal(await p.locator(c.tag).count(),1);
   assert.equal(await p.locator('form').evaluate(f=>new FormData(f).get('value')),defaults[c.id].initial);
   await p.locator(c.tag).evaluate(e=>e.disabled=true);
   assert.equal(await p.locator('form').evaluate(f=>new FormData(f).get('value')),null);
   await p.locator(c.tag).evaluate(e=>e.disabled=false);
   await p.getByRole('button',{name:'Reset example'}).click();
   assert.equal(await p.locator('form').evaluate(f=>new FormData(f).get('value')),defaults[c.id].initial);
   assert.deepEqual(js,['/controls/'+c.id+'.js']);assert.deepEqual(errors,[]);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   console.log('PASS isolated one-file example',c.id,'with initial/reset/disabled form semantics');await p.close();
  }
 }finally{await browser?.close();server.kill();}
})().catch(e=>{console.error(e);process.exitCode=1});
