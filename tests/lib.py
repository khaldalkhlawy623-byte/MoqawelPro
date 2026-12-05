import asyncio,sys,json
from playwright.sync_api import sync_playwright
import os
URL=os.environ.get('MP_URL','http://127.0.0.1:8765/index.html')
def boot(p,dark=False,lang='ar'):
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':800},locale='ar',device_scale_factor=1)
    pg=ctx.new_page();errs=[]
    pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)))
    ctx.add_init_script(f"localStorage.setItem('lang','{lang}');localStorage.setItem('theme','{'dark' if dark else 'light'}')")
    pg.goto(URL);pg.wait_for_selector('#splash',state='detached',timeout=15000)
    return b,ctx,pg,errs
def shot(pg,name):pg.screenshot(path=f'shots/{name}.png')
