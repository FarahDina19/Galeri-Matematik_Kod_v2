const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const http=require('node:http');
(async()=>{
 const server=http.createServer((req,res)=>{res.setHeader('Content-Type','text/html; charset=utf-8');res.end(fs.readFileSync(path.resolve(__dirname,'../index.html')));});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
  const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  // Independent numerical identities, not just checking each stored answer against itself.
  assert.equal(await page.evaluate(()=>{
   const gcd=(a,b)=>b?gcd(b,a%b):a;
   for(let i=0;i<200;i++)for(let level=1;level<=5;level++){
    const s=soalanSebutan(level).data,k=soalanKembang(level).data,f=soalanFaktor(level).data;
    for(const x of [-3,0,2,7])for(const y of [-2,0,5]){
     if(s.a*x+s.c*y+s.tanda*s.b*x+s.d*y!==s.ax*x+s.by*y)return false;
     if(k.a*(k.b*x+k.c)!==k.ax*x+k.pemalar)return false;
     if(f.a*x+f.b!==f.f*(f.m*x+f.n))return false;
    }
    if(gcd(f.a,Math.abs(f.b))!==f.f)return false;
   }return true;
  }),true);
  for(const gen of ['sebutan','kembang','faktor']){
   // Correct answers must be entered for every final component before awarding mastery.
   for(let attempt=0;attempt<2;attempt++){
    const answers=await page.evaluate(gen=>{const q=ALGEBRA.gens[gen](3);const host=document.createElement('div');host.id='test-host';document.querySelector('#test-host')?.remove();document.body.append(host);pasangSoalan(host,q,3,()=>{});return q.steps.filter(s=>s.akhir).map(s=>s.ans);},gen);
    for(let i=0;i<answers.length;i++){
     await page.locator('#test-host input:not(:disabled)').fill(String(answers[i]));await page.locator('#test-host form').last().getByRole('button',{name:'Semak',exact:true}).click();
     if(i<answers.length-1)assert.equal(await page.evaluate(gen=>P.skills['algebra-'+gen]?.cuba||0,gen),attempt);
    }
   }
   assert.equal(await page.evaluate(gen=>status('algebra-'+gen)[0],gen),'Boleh jawab sendiri');
  }
  // A known mistake gives a specific explanation, then prevents a corrected retry counting as solo.
  await page.evaluate(()=>{const q=soalanKembang(1);window.wrongConstant=q.data.c;window.rightConstant=q.data.pemalar;const host=document.querySelector('#test-host');pasangSoalan(host,q,3,()=>{});window.testAnswer=q.steps[1].ans;});
  await page.locator('#test-host input:not(:disabled)').fill(String(await page.evaluate(()=>window.testAnswer)));await page.locator('#test-host form').last().getByRole('button',{name:'Semak',exact:true}).click();
  await page.locator('#test-host input:not(:disabled)').fill(String(await page.evaluate(()=>window.wrongConstant)));await page.locator('#test-host form').last().getByRole('button',{name:'Semak',exact:true}).click();await page.locator('#test-host .fb.no').filter({hasText:'juga mesti didarab'}).waitFor();
  await page.locator('#test-host input:not(:disabled)').fill(String(await page.evaluate(()=>window.rightConstant)));await page.locator('#test-host form').last().getByRole('button',{name:'Semak',exact:true}).click();assert.notEqual(await page.evaluate(()=>status('algebra-kembang')[0]),'Boleh jawab sendiri');
  await page.evaluate(()=>document.querySelector('#test-host').remove());
  // New interactive missions, completion and responsive layout.
  for(const width of [360,390,768,1366]){
   await page.setViewportSize({width,height:900});await page.evaluate(()=>{location.hash='algebra-simulasi';papar();});
   for(const [mode,prediction,value] of [['sebutan','Tidak, hurufnya berbeza','5'],['kembang','Ya, kedua-dua sebutan','4'],['faktor','Kedua-dua sebutan','3']]){
    await page.locator(`[data-misi=${mode}]`).click();await page.getByRole('button',{name:prediction,exact:true}).click();await page.locator('.eksperimen input').fill(value);await page.locator('.eksperimen input').dispatchEvent('input');await page.locator('.uji-algebra').click();await page.getByText(/Sasaran dicapai/).waitFor();assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   }
   await page.locator('[data-misi=linear]').click();await page.getByRole('button',{name:'Bertambah',exact:true}).click();await page.locator('.uji input').fill('5');await page.locator('.uji input').dispatchEvent('input');await page.locator('.semak-sim').click();await page.locator('.kemajuan-sim').filter({hasText:'4 daripada 4'}).waitFor();
  }
  // Targeted review must select the relevant new generator, and progress must round-trip.
  for(const [tag,gen] of [['alsejenis','sebutan'],['alagih','kembang'],['alfaktor','faktor'],['altandafaktor','faktor']]){
   await page.evaluate(tag=>ulang(tag),tag);await page.waitForTimeout(40);assert.equal(await page.locator('#l-gen').inputValue(),gen);
  }
  assert.equal(await page.evaluate(()=>{const p=bacaProgres(eksport());return ['algebra-sebutan','algebra-kembang','algebra-faktor'].every(k=>p.skills[k].cuba===P.skills[k].cuba);}),true);
  // Complete the mixed game and check-faham; wrong answers advance without granting mastery.
  for(const [route,total] of [['algebra-game',8],['algebra-semak',5]]){
   await page.evaluate(route=>pergi(route),route);await page.waitForTimeout(30);
   for(let i=0;i<total;i++){
    await page.locator('#isi input:not(:disabled)').fill('999999');await page.locator('#isi form').last().getByRole('button',{name:'Semak',exact:true}).click();await page.locator('#isi .nx').click();
   }
   await page.getByRole('heading',{name:route==='algebra-game'?'0 daripada 8 betul sendiri':'0 daripada 5 betul tanpa bantuan',exact:true}).waitFor();
  }
  await page.evaluate(()=>pergi('algebra-nota'));await page.waitForTimeout(40);
  for(let i=0;i<4;i++)await page.getByRole('button',{name:'Nota seterusnya',exact:true}).click();await page.getByRole('heading',{name:'Pemfaktoran membalikkan pengembangan'}).waitFor();
  await page.screenshot({path:'/workspace/scratch/algebra-nota.png',fullPage:true});
  assert.deepEqual(errors,[]);console.log('PASS Algebra: 3000 generated identities; full multi-field answer flow; specific feedback; mastery reset; 3 visual missions at 4 widths; targeted review; progress round-trip; visual notes.');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
