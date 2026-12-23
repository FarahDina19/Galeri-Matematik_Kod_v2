const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
(async () => {
  const server = http.createServer((req,res) => {
    const file = req.url.split('?')[0] === '/' ? 'index.html' : req.url.slice(1).split('?')[0];
    if (!['index.html','Galeri-Matematik_App_v2.html'].includes(file)) {res.writeHead(404); return res.end();}
    res.setHeader('Content-Type','text/html; charset=utf-8'); res.end(fs.readFileSync(path.join(root,file)));
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const browser = await chromium.launch({headless:true, executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',args:['--no-sandbox']});
  try {
    const page=await browser.newPage(); const errors=[];page.on('pageerror',e=>errors.push(e.message));
    const base=`http://127.0.0.1:${server.address().port}`;
    assert.equal((await page.goto(base)).status(),200);
    assert.equal(await page.locator('.kt').count(),10);
    assert.equal(await page.getByRole('button',{name:'Belajar berpandu',exact:true}).count(),4);
    await page.getByRole('button',{name:'Lihat 3D',exact:true}).click();assert.equal(await page.locator('#hero-mod').getAttribute('aria-pressed'),'true');
    for(const width of [360,390,768,1366]) {
      await page.setViewportSize({width,height:900});
      for(const m of ['trig','stat','algebra','indeks']) for(const step of ['topik','asas','situasi','simulasi','nota','contoh','latihan','game','semak']) {
        await page.evaluate(h=>{location.hash=h}, m+(step==='topik'?'':'-'+step));
        await page.waitForTimeout(25);
        assert.equal(await page.locator('#isi').count(),1,`${m}-${step}`);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`overflow ${width} ${m}-${step}`);
      }
    }
    // Every generator: exact answers accepted across all levels; all exercise variants render.
    for(const m of ['trig','stat','algebra','indeks']) {
      assert.equal(await page.evaluate(id=>{
        for(const gen of Object.values(MOD[id].gens)) for(let aras=1;aras<=5;aras++) for(let i=0;i<12;i++) {
          const q=gen(aras);if(!q.steps.some(x=>x.akhir))return false;
          for(const step of q.steps) if(step.opts ? !step.opts.some(x=>x.ok) : !semak(step,String(step.ans)).ok)return false;
        }return true;
      },m),true,`answers ${m}`);
      for(const jenis of ['silap','susun','padan','label']) {
        await page.evaluate(({m,jenis})=>{LT.jenis=jenis;pergi(m+'-latihan');if(S.m?.id===m)papar();},{m,jenis});
        await page.waitForTimeout(30);assert(await page.locator('#isi button').count()>0);
      }
    }
    const progress=await page.evaluate(()=>{
      P=kosong();skil('algebra-linear').baca=1;const readOnly=status('algebra-linear')[0];
      catat('algebra-linear',{solo:true,bantu:false});const once=status('algebra-linear')[0];
      catat('algebra-linear',{solo:true,bantu:false});const twice=status('algebra-linear')[0];
      P.nama='Pelajar Uji';P.kelas='Kelas A';P.last={m:'algebra',l:'latihan'};
      const round=bacaProgres(eksport());
      const invalid=[null,[],{v:1,skills:null,mist:{},log:[]},{v:1,skills:{},mist:null,log:[]}].every(x=>bacaProgres(JSON.stringify(x))===null);
      const forged=bacaProgres(JSON.stringify({...kosong(),skills:{'algebra-linear':{cuba:4,betul:4,solo:99}}}));
      catat('algebra-linear',{solo:false,bantu:true});
      return {readOnly,once,twice,round,invalid,forged:forged.skills['algebra-linear'].solo,afterHint:status('algebra-linear')[0]};
    });
    assert.equal(progress.readOnly,'Sudah baca');assert.equal(progress.once,'Sudah cuba');assert.equal(progress.twice,'Boleh jawab sendiri');assert.equal(progress.afterHint,'Sudah cuba');assert(progress.invalid);assert.equal(progress.forged,0);assert.equal(progress.round.skills['algebra-linear'].solo,2);assert.equal(progress.round.nama,'Pelajar Uji');
    // UI export/import and persistence, including malformed data.
    await page.evaluate(()=>pergi('progres'));await page.waitForTimeout(35);
    await page.locator('#kodprogres').fill('{"v":1,"skills":null,"mist":{},"log":[]}');await page.locator('.mk').click();await page.getByText('Kod atau fail ini tidak dikenali. Progress anda tidak berubah.').waitFor();
    await page.locator('#kodprogres').fill(JSON.stringify(progress.round));await page.locator('.mk').click();await page.getByText('Progress berjaya dimuat masuk.').waitFor();await page.reload();
    assert.equal(await page.locator('#pnama').inputValue(),'Pelajar Uji');
    await page.evaluate(()=>pergi('utama'));await page.getByRole('button',{name:'Sambung',exact:true}).waitFor();await page.getByRole('button',{name:'Sambung',exact:true}).click();await page.waitForURL('**/#algebra-latihan');
    // Finish each new simulation through prediction, adjustment and verification.
    for(const m of ['algebra','indeks']) {
      await page.evaluate(m=>pergi(m+'-simulasi'),m);await page.waitForTimeout(30);
      await page.getByRole('button',{name:'Bertambah',exact:true}).click();
      await page.locator('.uji input').fill(m==='algebra'?'5':'4');await page.locator('.uji input').dispatchEvent('input');await page.locator('.semak-sim').click();await page.getByText(/Sasaran dicapai/).waitFor();
    }
    await page.evaluate(()=>pergi('pensyarah'));await page.waitForTimeout(25);await page.locator('.ct').click();await page.getByText('Ini contoh rekaan, bukan data pelajar sebenar.').waitFor();
    await page.goto(base+'/Galeri-Matematik_App_v2.html');assert.equal(await page.locator('.kt').count(),10);
    await page.setViewportSize({width:1366,height:950});await page.screenshot({path:'/workspace/scratch/galeri-desktop.png',fullPage:true});
    await page.setViewportSize({width:390,height:844});await page.screenshot({path:'/workspace/scratch/galeri-telefon.png',fullPage:true});
    assert.deepEqual(errors,[]);console.log('PASS: root + legacy URL; 4 widths × 4 modules × 9 routes; all exercise variants; randomized answers; mastery; progress import/export + reload; resume; simulations; lecturer view.');
  } finally {await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
