# Open index.html with file:// as if double-clicked by a user, press Space, and check that the game starts.
import sys,json
from playwright.sync_api import sync_playwright
url=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':960,'height':540});errs=[]
    pg.on('pageerror',lambda e: errs.append('PAGEERROR '+str(e)[:300]))
    pg.on('console',lambda m: errs.append(m.type+': '+m.text[:200]) if m.type=='error' else None)
    pg.goto(url)
    pg.wait_for_function("window.__fcp && window.__fcp.G.mode==='attract'",timeout=120000)
    print('loaded: start disabled =',pg.evaluate("document.getElementById('start').disabled"),'| loading hidden =',pg.evaluate("document.getElementById('loading').hidden"))
    pg.evaluate("document.getAnimations().forEach(a=>{a.pause();a.currentTime=2000})"); pg.screenshot(path='/tmp/f_cover.png')
    pg.keyboard.press('Space'); pg.wait_for_timeout(1500)
    print('after SPACE: mode =',pg.evaluate("window.__fcp.G.mode"),'| hud hidden =',pg.evaluate("document.getElementById('hud').hidden"))
    pg.keyboard.press('Digit2'); pg.wait_for_timeout(300); print('after 2: pick =',pg.evaluate("window.__fcp.G.pick"))
    pg.screenshot(path='/tmp/f_play.png'); print('errors:',errs[:5]); b.close()
