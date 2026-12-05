import { chromium } from 'playwright';
const [url,out,w=440,h=560]=process.argv.slice(2);
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:+w,height:+h}});
await p.goto(url); await p.waitForTimeout(300); await p.screenshot({path:out}); await b.close();
