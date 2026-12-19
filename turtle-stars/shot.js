const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:830},deviceScaleFactor:Number(process.argv[3]||1)});
await p.goto('file://'+__dirname+'/mockup.html');await p.waitForTimeout(1500);
await p.screenshot({path:process.argv[2],fullPage:true});await b.close()})();
