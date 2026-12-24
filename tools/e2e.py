# Play a full match in real time (?secs=20), enter and save a name, view the leaderboard on a second screen, then wait for the title screen and demo to start.
import sys,json,time
from playwright.sync_api import sync_playwright
base=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    ctx=b.new_context(viewport={'width':800,'height':450}); pg=ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e: errs.append('PAGEERROR '+str(e)[:300])); pg.on('console',lambda m: errs.append(m.text[:200]) if m.type=='error' else None)
    pg.goto(base+'?secs=20'); pg.wait_for_function("window.__fcp && window.__fcp.G.mode==='attract'",timeout=120000)
    pg.evaluate("localStorage.removeItem('fcp_leaderboard_v1')"); pg.keyboard.press('Space')
    t0=time.time(); held=False
    while time.time()-t0<240:
        st=pg.evaluate("({m:__fcp.G.mode,c:__fcp.coach.state,ph:__fcp.G.phase,pk:__fcp.G.pick,ct:__fcp.coach.t})")
        if st['m']!='play': break
        want=st['c']=='away' and st['ct']>0.5
        if want and not held: pg.keyboard.down('Space'); held=True
        if not want and held: pg.keyboard.up('Space'); held=False
        if st['ph']=='call' and st['pk']<0: pg.keyboard.press('Digit'+str(1+int(time.time()*7)%3))
        pg.wait_for_timeout(60)
    if held: pg.keyboard.up('Space')
    print('game over after %.0fs:'%(time.time()-t0), pg.evaluate("({mode:__fcp.G.mode,us:__fcp.G.us,them:__fcp.G.them,rounds:__fcp.G.rounds,peeks:__fcp.G.peeks,reads:__fcp.G.reads,react:__fcp.G.react.map(v=>+v.toFixed(2)),techs:__fcp.G.techs})"))
    pg.screenshot(path='/tmp/e2e_over.png')
    print('stats:', pg.evaluate("[document.getElementById('ovT').textContent,document.getElementById('ovR').textContent,document.getElementById('ovK').innerText.replace(/\\n+/g,' | ')]"))
    for k in 'SAM': pg.keyboard.press(k)
    pg.keyboard.press('Enter'); pg.wait_for_timeout(400)
    print('saved:', pg.evaluate("localStorage.getItem('fcp_leaderboard_v1')"), '| again visible:', pg.evaluate("!document.getElementById('again').hidden"))
    b2=ctx.new_page(); b2.goto(base+'?board'); b2.wait_for_timeout(800)
    print('board page:', b2.evaluate("document.getElementById('lbMini').innerText.replace(/\\n+/g,' ')")); b2.screenshot(path='/tmp/e2e_board.png'); b2.close()
    t1=time.time(); pg.wait_for_function("__fcp.G.mode==='attract'",timeout=120000); print('back to attract after %.0fs idle'%(time.time()-t1))
    t1=time.time(); pg.wait_for_function("__fcp.G.mode==='play' && __fcp.G.demo",timeout=120000); print('demo started after %.0fs'%(time.time()-t1))
    pg.wait_for_timeout(5000); pg.screenshot(path='/tmp/e2e_demo.png')
    pg.keyboard.press('Space'); pg.wait_for_timeout(300); print('key during demo -> demo:',pg.evaluate("__fcp.G.demo"),'mode:',pg.evaluate("__fcp.G.mode"),'t:',pg.evaluate("+__fcp.G.t.toFixed(1)"))
    print('errors:',errs[:5]); b.close()
