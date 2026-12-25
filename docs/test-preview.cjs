const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
const preview = pathToFileURL(path.join(__dirname, 'try-it.html')).href;
async function run() {
  const browser = await chromium.launch({executablePath:process.env.CHROME_BIN || 'google-chrome', headless:true, args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
  try {
    for (const viewport of [{width:1280,height:900},{width:320,height:780}]) {
      const page = await browser.newPage({viewport,reducedMotion:'reduce'});
      let errors=[]; page.on('pageerror', e=>errors.push(e.message));
      await page.goto(preview);
      await page.getByText('Gallery entrance · 3 exhibits').waitFor();
      assert.equal(await page.locator('#motion').textContent(),'Resume motion');
      assert.equal(await page.locator('#previous').isDisabled(), true);
      const canvas=()=>page.locator('canvas').evaluate(c=>{
        const px=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
        let hash=0, count=0;
        for (let i=0;i<px.length;i+=4) if(px[i+3]){hash=(Math.imul(hash,31)+px[i]+3*px[i+1]+7*px[i+2]+11*(i/4))>>>0;count++}
        return [hash,count];
      });
      const initial=await canvas(); assert(initial[1]>1000);
      await page.locator('#next').focus();
      await page.keyboard.press('Enter');
      assert.equal(await page.locator('#location').textContent(),'Stop 1 of 3 · Flower');
      assert.equal(await page.locator('#exhibit-fact h2').textContent(),'FLOWER');
      const flower=await canvas(); assert.notDeepEqual(initial,flower);
      await page.locator('#next').focus(); await page.keyboard.press('Space');
      assert.equal(await page.locator('#location').textContent(),'Stop 2 of 3 · Bee');
      assert.match(await page.locator('#exhibit-fact p').textContent(),/Bees carry pollen/);
      const bee=await canvas(); assert.notDeepEqual(flower,bee);
      await page.getByRole('button',{name:'Look above',exact:true}).click();
      assert.equal(await page.locator('#location').textContent(),'Stop 2 of 3 · Bee');
      assert.equal(await page.locator('[data-view=above]').getAttribute('aria-pressed'),'true');
      const above=await canvas(); assert.notDeepEqual(bee,above);
      for (const direction of ['left','right']) {
        await page.locator(`[data-view=${direction}]`).click();
        assert.equal(await page.locator(`[data-view=${direction}]`).getAttribute('aria-pressed'),'true');
        assert.equal(await page.locator('#location').textContent(),'Stop 2 of 3 · Bee');
        assert.notDeepEqual(await canvas(),above);
      }
      await page.locator('[data-view=above]').click();
      await page.locator('#next').click();
      assert.equal(await page.locator('#location').textContent(),'Stop 3 of 3 · Mushroom');
      assert.equal(await page.locator('#next').isDisabled(),true);
      assert.equal(await page.locator('#previous').evaluate(e=>document.activeElement===e),true);
      assert.match(await page.locator('#exhibit-fact p').textContent(),/fruiting bodies/);
      assert.notDeepEqual(above,await canvas());
      await page.locator('#previous').click(); assert.equal(await page.locator('#location').textContent(),'Stop 2 of 3 · Bee');
      await page.getByRole('button',{name:'Flower',exact:true}).click();
      assert.equal(await page.locator('#location').textContent(),'Stop 1 of 3 · Flower');
      await page.locator('#overview').click(); assert.equal(await page.locator('#location').textContent(),'Gallery entrance · 3 exhibits');
      assert.equal(await page.locator('[data-view=above]').getAttribute('aria-pressed'),'true');
      await page.locator('#reset').click(); assert.equal(await page.locator('[data-view=front]').getAttribute('aria-pressed'),'true');
      assert.deepEqual(await canvas(),initial);
      assert.equal(await page.locator('#motion').textContent(),'Resume motion');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.deepEqual(errors,[]);
      await page.locator('#motion').click();
      assert.equal(await page.locator('#motion').textContent(),'Pause motion');
      await page.locator('#motion').click();
      assert.equal(await page.locator('#motion').textContent(),'Resume motion');
      console.log(viewport.width+'px PASS', {initial,flower,bee,above});
      await page.close();
    }
  } finally {await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
