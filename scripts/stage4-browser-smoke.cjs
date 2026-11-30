const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 for(const width of [390,1280]){
 const page=await browser.newPage({viewport:{width,height:900}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8765/motivo/',{waitUntil:'domcontentloaded'}).catch(()=>{});
 if(!(await page.getByText('Build your shortlist',{exact:true}).count())) await page.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded'});
 await page.getByText('Build your shortlist',{exact:true}).waitFor();
 await page.screenshot({path:'/tmp/motivo-before-'+width+'.png',fullPage:true});
 await page.getByLabel('Search vehicles').fill('test query');
 const abs=page.getByRole('button',{name:/^ABS/});
 await abs.click();
 await page.waitForFunction(()=>Array.from(document.querySelectorAll('[role=button]')).some(e=>(e.getAttribute('aria-label')==='ABS'||e.textContent.trim().startsWith('ABS'))&&(e.getAttribute('aria-selected')==='true'||e.getAttribute('aria-pressed')==='true'||e.textContent.includes('✓'))));
 await page.getByRole('button',{name:'Include unknown filter values',exact:true}).click();
 await page.getByText('0 matching cars',{exact:true}).waitFor();
 await page.getByText('Compare cars (0/3)',{exact:true}).waitFor();
 const analytics=page.getByRole('switch',{name:'analytics',exact:true});
 await analytics.waitFor();
 assert.equal(await analytics.getAttribute('aria-checked'),'false');
 await analytics.click();
 await page.reload({waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>document.querySelector('[role="switch"][aria-label="analytics"]')?.getAttribute('aria-checked')==='true');
 await page.getByRole('button',{name:'Reject optional preferences'}).click();
 await page.reload({waitUntil:'domcontentloaded'});
 await analytics.waitFor();
 assert.equal(await analytics.getAttribute('aria-checked'),'false');
 await page.getByRole('button',{name:'Clear session selections and preferences'}).click();
 assert.equal(await page.evaluate(()=>localStorage.getItem('motivo.consent.v1')),null);
 await page.screenshot({path:'/tmp/motivo-'+width+'.png',fullPage:true});
 assert.deepEqual(errors,[]);
 await page.close();
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
