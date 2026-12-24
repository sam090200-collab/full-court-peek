# Usage: python3 shot.py <url> <out.png> [width height] [wait_title] [js_before_shot]
import sys,json
from playwright.sync_api import sync_playwright
url,out=sys.argv[1],sys.argv[2];w=int(sys.argv[3]) if len(sys.argv)>3 else 1280;h=int(sys.argv[4]) if len(sys.argv)>4 else 720
title=sys.argv[5] if len(sys.argv)>5 else 'done';js=sys.argv[6] if len(sys.argv)>6 else None
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
    pg=b.new_page(viewport={'width':w,'height':h});errs=[]
    pg.on('console',lambda m: errs.append(m.type+': '+m.text[:300]) if m.type in('error','warning') and 'GL Driver' not in m.text else None)
    pg.on('pageerror',lambda e: errs.append('PAGEERROR: '+str(e)[:400]))
    pg.goto(url)
    try: pg.wait_for_function("document.title.indexOf(%s)===0"%json.dumps(title),timeout=90000)
    except Exception as e: errs.append('TIMEOUT waiting title; title='+pg.title())
    if js: print('js:',json.dumps(pg.evaluate(js),ensure_ascii=False)[:1500])
    shots=[a for a in sys.argv[7:]]
    for i in range(0,len(shots),2):
        print('js%d:'%i,json.dumps(pg.evaluate(shots[i]),ensure_ascii=False)[:300]); pg.screenshot(path=shots[i+1])
    pg.screenshot(path=out);print('info:',json.dumps(pg.evaluate('window.__info||null'),ensure_ascii=False)[:800]);print('errors:',len(errs),errs[:6]);b.close()
