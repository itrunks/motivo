const {chromium,firefox,webkit}=require('playwright');
const assert=require('node:assert/strict');
async function searchAccessible(page){
 return await page.getByLabel('Search vehicles').count()===1 &&
 await page.getByRole('button',{name:'ABS',exact:true}).count()===1 &&
 await page.getByRole('switch',{name:'analytics',exact:true}).count()===1;
}
(async()=>{for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
 const browser=await engine.launch({headless:true});
 try{for(const width of [390,1280]){
 const page=await browser.newPage({viewport:{width,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 try{
 await page.goto('http://127.0.0.1:8765/motivo/');
 const count=n=>page.getByText(n+' matching cars',{exact:true}).waitFor();
 await count(3);
 assert.equal(await searchAccessible(page),true);
 await page.getByLabel('Search vehicles').focus();
 assert.equal(await page.getByLabel('Search vehicles').evaluate(e=>document.activeElement===e),true);
 assert.equal(await page.getByText('Hidden',{exact:true}).count(),0);
 const search=page.getByLabel('Search vehicles');
 await search.fill('Beta');await count(1);await search.fill('');await count(3);
 await page.getByTestId('choice-Petrol-off').click();await count(2);
 await page.getByTestId('choice-ABS-off').click();await count(1);
 await page.getByTestId('choice-Include unknown filter values-off').click();await count(2);
 const add=page.getByRole('button',{name:'Add to comparison',exact:true});
 await add.first().click();await add.first().click();
 await page.getByText('Compare cars (2/3)',{exact:true}).waitFor();
 await page.getByText('QA Synthetic Alpha',{exact:true}).waitFor();
 await page.getByText('QA Synthetic Beta',{exact:true}).waitFor();
 await page.getByText('Unknown',{exact:true}).first().waitFor();
 await page.getByText('90 / 100 priority score',{exact:true}).waitFor();
 await page.getByText('Priority score not available',{exact:true}).waitFor();
 await page.context().setOffline(true);
 await search.fill('Alpha');await count(1);
 await search.fill('');await count(2);
 await page.context().setOffline(false);
 assert.deepEqual(errors,[]);
 }finally{await page.screenshot({path:'/tmp/motivo-e2e-'+name+'-'+width+'.png',fullPage:true});await page.close();}
 }}finally{await browser.close();}
}})().catch(e=>{console.error(e);process.exitCode=1;});
