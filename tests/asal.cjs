const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
(async()=>{
 const server=http.createServer((req,res)=>{res.setHeader('Content-Type','text/html; charset=utf-8');res.end(fs.readFileSync(path.resolve(__dirname,'../index.html')));});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
  const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(`http://127.0.0.1:${server.address().port}/#algebra`);
  await page.locator('.peta-asal-details summary').click();assert.equal(await page.locator('.peta-algebra').count(),7);
  const links=await page.locator('.peta-algebra a').evaluateAll(a=>a.map(x=>x.href));assert.equal(new Set(links).size,7);assert(links.every(l=>l.startsWith('https://farahdina19.github.io/ALGEBRA/')));
  // Complete input parsing: reject partial matches, unsupported syntax and non-mathematical content.
  const parser=await page.evaluate(()=>{
   const good=['5x+8y+4','4 + 8y + 5x','5*x+8*y+4','+5x+8y+4'].every(s=>{const p=bacaUngkapanCVA(s);return p.x===5&&p.y===8&&p.pemalar===4;});
   const bad=['','5xx+8y+4','5x8y4','x^2','(x+1)','5x+','NaN','Infinity','0/0','5x=1','<img src=x onerror=alert(1)>','5x;alert(1)','1'.repeat(161)].every(s=>bacaUngkapanCVA(s)===null);
   return{good,bad};
  });assert(parser.good&&parser.bad);
  for(const width of [360,390,768,1366]){
   await page.setViewportSize({width,height:900});
   await page.evaluate(()=>{pergi('algebra-simulasi');papar();});await page.locator('[data-misi=cva]').click();
   await page.getByRole('button',{name:'Tidak, kumpulkan mengikut jenis',exact:true}).click();
   await page.locator('.semak-cva').click();await page.getByText('Masih ada kad yang belum diletakkan.',{exact:false}).waitFor();assert(await page.locator('.abstrak-cva').isHidden());
   // Deliberate wrong basket and correction; all labels remain usable by keyboard.
   const targets=['y','y','x','y','pemalar'];
   for(let i=0;i<5;i++){await page.locator(`[data-kad-cva="${i}"]`).click();await page.locator(`[data-bakul="${targets[i]}"]`).click();}
   await page.locator('.semak-cva').click();await page.getByText('Kad 3x perlu berada dalam bakul x.',{exact:false}).waitFor();
   await page.locator('[data-kad-cva="0"]').focus();await page.keyboard.press('Enter');await page.locator('[data-bakul=x]').focus();await page.keyboard.press('Enter');
   await page.locator('.semak-cva').click();await page.locator('.jawab-cva input').waitFor();
   await page.locator('.jawab-cva input').fill('13x+4');await page.getByRole('button',{name:'Semak ungkapan',exact:true}).click();await page.getByText('Semak kumpulan epal:',{exact:false}).waitFor();
   await page.locator('.jawab-cva input').fill('3x+2x+8y+4');await page.getByRole('button',{name:'Semak ungkapan',exact:true}).click();await page.getByText('Nilai ungkapan sudah setara.',{exact:false}).waitFor();
   await page.locator('.jawab-cva input').fill('4+8y+5x');await page.getByRole('button',{name:'Semak ungkapan',exact:true}).click();await page.getByText('Aktiviti berpandu ini direkod sebagai latihan dengan bantuan.',{exact:false}).waitFor();
   assert.equal(await page.evaluate(()=>P.skills['algebra-sebutan'].solo),0);
   const before=await page.evaluate(()=>P.skills['algebra-sebutan'].cuba);await page.evaluate(()=>document.querySelector('.jawab-cva').dispatchEvent(new Event('submit',{cancelable:true})));assert.equal(await page.evaluate(()=>P.skills['algebra-sebutan'].cuba),before);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if(width===390)await page.screenshot({path:'/workspace/scratch/algebra-cva-telefon.png',fullPage:true});
  }
  // All five missions must be completed before the simulator step is marked complete.
  for(const [mode,prediction,value] of [['sebutan','Tidak, hurufnya berbeza','5'],['kembang','Ya, kedua-dua sebutan','4'],['faktor','Kedua-dua sebutan','3']]){
   await page.locator(`[data-misi=${mode}]`).click();await page.getByRole('button',{name:prediction,exact:true}).click();await page.locator('.eksperimen input').fill(value);await page.locator('.eksperimen input').dispatchEvent('input');await page.locator('.uji-algebra').click();
  }
  await page.locator('[data-misi=linear]').click();await page.getByRole('button',{name:'Bertambah',exact:true}).click();await page.locator('.uji input').fill('5');await page.locator('.uji input').dispatchEvent('input');await page.locator('.semak-sim').click();await page.locator('.kemajuan-sim').filter({hasText:'5 daripada 5'}).waitFor();assert.equal(await page.evaluate(()=>P.lawat.algebra.simulasi),1);
  // Model bars are generated for each question and preserve a constant total.
  assert.equal(await page.evaluate(()=>{for(let i=0;i<100;i++){const q=ALGEBRA.gens.asas(4),{a,b,x,jumlah}=q.data;if(a*x+b!==jumlah||!q.fig.includes('Model bar'))return false;}return true;}),true);
  await page.evaluate(()=>pergi('algebra-contoh'));await page.locator('.bar-model').waitFor();
  await page.evaluate(()=>pergi('algebra-nota'));for(let i=0;i<5;i++)await page.getByRole('button',{name:'Nota seterusnya',exact:true}).click();
  await page.getByRole('button',{name:'Pemalar',exact:true}).click();await page.locator('.penerangan-istilah').filter({hasText:'−9'}).waitFor();
  await page.getByRole('button',{name:'Nota seterusnya',exact:true}).click();await page.getByRole('heading',{name:'Daripada model bar kepada persamaan',exact:true}).waitFor();
  await page.evaluate(()=>{P.last=null;pergi('algebra');});await page.setViewportSize({width:1366,height:950});await page.waitForTimeout(50);await page.locator('.peta-asal-details summary').click();await page.screenshot({path:'/workspace/scratch/algebra-peta.png',fullPage:true});
  assert.deepEqual(errors,[]);console.log('PASS: seven original topic links; strict expression parsing; CVA sorting/correction and keyboard use; full expression feedback; assisted progress; no duplicate submissions; four viewports; model bars; interactive glossary.');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
