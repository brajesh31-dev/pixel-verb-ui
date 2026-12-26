'use strict';
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),assert=require('node:assert/strict'),cp=require('node:child_process'),path=require('node:path');
const port=8789;
(async()=>{
 const server=cp.spawn('python3',['-m','http.server',String(port),'--bind','127.0.0.1'],{cwd:path.resolve(__dirname,'..'),stdio:'ignore'});let browser;
 try{
  await new Promise(r=>setTimeout(r,400));
  browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
  for(const viewport of [{width:1280,height:840},{width:390,height:740},{width:320,height:700}]){
   const page=await browser.newPage({viewport,reducedMotion:viewport.width===320?'reduce':'no-preference'}),errors=[];
   page.on('pageerror',e=>errors.push(String(e)));page.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status())});
   await page.goto('http://127.0.0.1:'+port+'/');await page.waitForFunction(()=>['pv-bloom-charge','pv-warp-pocket','pv-prism-relay','pv-trail-compass','pv-thump-hold','pv-rune-sorter'].every(t=>customElements.get(t)));
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'no horizontal overflow');
   const bloom=page.locator('pv-bloom-charge'),range=bloom.getByRole('slider'),confirm=bloom.getByRole('button',{name:'Confirm bloom'});
   assert.equal(await bloom.evaluate(e=>e.value),25);assert.equal(await confirm.isEnabled(),false);
   await range.focus();await range.press('End');assert.equal(await bloom.evaluate(e=>e.draft),100);assert.equal(await bloom.evaluate(e=>e.value),25);assert.equal(await bloom.locator('.petal.on').count(),10);
   await confirm.click();assert.equal(await bloom.evaluate(e=>e.value),100);assert.equal(await bloom.evaluate(e=>new FormData(e.closest('form')).get('charge')),'100');
   assert.equal(await bloom.locator('.charge-fill').getAttribute('width'),'38');await range.focus();await range.press('Home');await bloom.getByRole('button',{name:'Restore'}).click();assert.equal(await bloom.evaluate(e=>e.draft),100);
   await bloom.locator('..').getByRole('button',{name:'Reset'}).click();assert.equal(await bloom.evaluate(e=>e.value),25);
   await bloom.evaluate(e=>e.disabled=true);assert.equal(await range.isEnabled(),false);assert.equal(await bloom.evaluate(e=>new FormData(e.closest('form')).has('charge')),false);
   const warp=page.locator('pv-warp-pocket');assert.equal(await warp.evaluate(e=>e.value),'spark');
   const spark=warp.getByRole('radio',{name:'SPARK'});await spark.focus();await spark.press('ArrowRight');assert.equal(await warp.evaluate(e=>e.value),'orb');assert.equal(await warp.locator('.portal.active').getAttribute('data-slot'),'orb');assert.equal(await warp.evaluate(e=>new FormData(e.closest('form')).get('pocket')),'orb');assert.equal(await warp.locator('.runner').evaluate(e=>e.style.transform),'translateX(80px)');
   await warp.locator('..').getByRole('button',{name:'Reset'}).click();assert.equal(await warp.evaluate(e=>e.value),'spark');
   await warp.evaluate(e=>e.disabled=true);assert.equal(await spark.isEnabled(),false);
   const prism=page.locator('pv-prism-relay'),sw=prism.getByRole('switch');assert.equal(await prism.evaluate(e=>new FormData(e.closest('form')).has('relay')),false);
   await sw.focus();await sw.press('Space');assert.equal(await prism.evaluate(e=>e.checked),true);assert.equal(await prism.locator('.scene').evaluate(e=>e.classList.contains('on')),true);assert.equal(await prism.evaluate(e=>new FormData(e.closest('form')).get('relay')),'on');
   await prism.locator('..').getByRole('button',{name:'Reset'}).click();assert.equal(await prism.evaluate(e=>e.checked),false);await prism.evaluate(e=>e.disabled=true);assert.equal(await sw.isEnabled(),false);
   const trail=page.locator('pv-trail-compass'),center=trail.getByRole('radio',{name:'Column 3, row 3'});
   assert.deepEqual(await trail.evaluate(e=>e.value),{x:2,y:2});await center.focus();await center.press('ArrowRight');assert.deepEqual(await trail.evaluate(e=>e.value),{x:3,y:2});await trail.getByRole('radio',{name:'Column 4, row 3'}).press('ArrowDown');assert.deepEqual(await trail.evaluate(e=>e.value),{x:3,y:3});assert.equal(await trail.locator('.scout').evaluate(e=>e.style.transform),'translate(68.4px, 48px)');assert.equal(await trail.evaluate(e=>new FormData(e.closest('form')).get('position')),'{"x":3,"y":3}');
   await trail.getByRole('radio',{name:'Column 1, row 1'}).click();assert.deepEqual(await trail.evaluate(e=>e.value),{x:0,y:0});await trail.locator('..').getByRole('button',{name:'Reset'}).click();assert.deepEqual(await trail.evaluate(e=>e.value),{x:2,y:2});await trail.evaluate(e=>e.disabled=true);assert.equal(await center.isEnabled(),false);assert.equal(await trail.evaluate(e=>new FormData(e.closest('form')).has('position')),false);
   const thump=page.locator('pv-thump-hold'),hold=thump.getByRole('button',{name:/Hold Thump/}),alternate=thump.getByRole('button',{name:'Confirm without holding'});
   assert.equal(await thump.evaluate(e=>e.confirmed),false);await hold.focus();await page.keyboard.down('Space');await page.waitForTimeout(180);assert.ok(Number(await thump.getByRole('progressbar').getAttribute('aria-valuenow'))>0);await page.keyboard.up('Space');assert.equal(await thump.evaluate(e=>e.confirmed),false);assert.equal(await thump.getByRole('progressbar').getAttribute('aria-valuenow'),'0');
   await hold.focus();await page.keyboard.down('Space');await page.waitForTimeout(800);await page.keyboard.up('Space');assert.equal(await thump.evaluate(e=>e.confirmed),true);assert.equal(await thump.locator('.stage').getAttribute('data-done'),'true');assert.equal(await thump.evaluate(e=>new FormData(e.closest('form')).get('confirmed')),'confirmed');
   await thump.locator('..').locator(':scope > .controls > button').click();assert.equal(await thump.evaluate(e=>e.confirmed),false);assert.equal(await thump.evaluate(e=>new FormData(e.closest('form')).has('confirmed')),false);
   await hold.scrollIntoViewIfNeeded();const rect=await hold.boundingBox();await page.mouse.move(rect.x+rect.width/2,rect.y+rect.height/2);await page.mouse.down();await page.waitForTimeout(120);await page.mouse.up();assert.equal(await thump.evaluate(e=>e.confirmed),false);
   await alternate.click();assert.equal(await thump.evaluate(e=>e.confirmed),false);await thump.getByRole('button',{name:'Confirm now'}).click();assert.equal(await thump.evaluate(e=>e.confirmed),true);
   await thump.evaluate(e=>e.disabled=true);assert.equal(await hold.isEnabled(),false);assert.equal(await thump.evaluate(e=>new FormData(e.closest('form')).has('confirmed')),false);
   const sort=page.locator('pv-rune-sorter'),left=sort.getByRole('button',{name:'← Move left'}),right=sort.getByRole('button',{name:'Move right →'});
   assert.deepEqual(await sort.evaluate(e=>e.value),['tide','ember','moss']);assert.equal(await sort.evaluate(e=>e.selected),'ember');await right.click();assert.deepEqual(await sort.evaluate(e=>e.value),['tide','moss','ember']);assert.equal(await right.isEnabled(),false);assert.equal(await sort.locator('.rune[data-id=ember]').evaluate(e=>e.style.transform),'translateX(88px)');
   assert.equal(await sort.evaluate(e=>new FormData(e.closest('form')).get('priority')),'["tide","moss","ember"]');await sort.locator('label').filter({hasText:'MOSS'}).click();assert.deepEqual(await sort.evaluate(e=>e.value),['tide','moss','ember']);await left.click();assert.deepEqual(await sort.evaluate(e=>e.value),['moss','tide','ember']);assert.equal(await left.isEnabled(),false);
   await sort.getByRole('button',{name:'Restore order'}).click();assert.deepEqual(await sort.evaluate(e=>e.value),['tide','ember','moss']);await sort.evaluate(e=>{e.value=['ember','unknown','ember','tide'];});assert.deepEqual(await sort.evaluate(e=>e.value),['ember','tide','moss']);await sort.locator('..').getByRole('button',{name:'Reset',exact:true}).click();assert.deepEqual(await sort.evaluate(e=>e.value),['tide','ember','moss']);await sort.evaluate(e=>e.disabled=true);assert.equal(await left.isEnabled(),false);assert.equal(await sort.evaluate(e=>new FormData(e.closest('form')).has('priority')),false);
   assert.deepEqual(errors,[]);console.log('PASS all six functional controls, forms, keyboard, visual state and width',viewport.width);
   await page.close();
  }
 }finally{await browser?.close();server.kill();}
})().catch(e=>{console.error(e);process.exitCode=1});
