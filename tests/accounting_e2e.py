import sys,json,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
def fill(pg,i,v):pg.fill('#f_'+i,str(v))
def sel(pg,i,v):pg.select_option('#f_'+i,v)
def wait(pg,ms=350):pg.wait_for_timeout(ms)
with sync_playwright() as p:
    b,ctx,pg,errs=boot(p)
    # --- register
    pg.click('#b1');wait(pg);pg.fill('#u','khaled');pg.fill('#p','secret123');pg.fill('#pin','1234');pg.click('#b1');pg.wait_for_selector('.code',timeout=10000);shot(pg,'02_rec')
    pg.click('#b3');wait(pg,800);print('after rec ->',pg.inner_text('#top'))
    shot(pg,'03_settings_acc')
    # company data
    pg.fill('#n','شركة الخلاوي للمقاولات');pg.fill('#ph','0500000000');pg.click('#sv');wait(pg,500);shot(pg,'04_saved_toast')
    # --- home
    pg.click('.nav button[data-g=home]');wait(pg,700);shot(pg,'05a_whatsnew');pg.click('#wn');wait(pg,300);shot(pg,'05_home_masked')
    print('masked values:',pg.eval_on_selector_all('.hero .mv','e=>e.map(x=>x.textContent)'))
    # wizard: opening balances
    pg.click('#b2');wait(pg);pg.fill('#w_cash','10000');pg.fill('#w_bank','5000');pg.fill('#w_recv','3000');pg.fill('#w_debt','2000');pg.click('#b1');wait(pg,300)
    pg.click('.modal-ok, .mdl [data-y]');wait(pg,700)
    shot(pg,'06_home_after_wizard')
    # tap amount reveal
    pg.click('.hero .mv');wait(pg,200);print('revealed:',pg.inner_text('.hero .hv'))
    # eye toggle
    pg.click('#tbEye');wait(pg,500);print('all shown kpis:',pg.eval_on_selector_all('.kpi b','e=>e.map(x=>x.innerText)'));shot(pg,'07_home_shown')
    pg.click('#tbEye');wait(pg,300)
    # --- worker
    pg.click('.nav button[data-g=wk]');wait(pg);pg.click('#b1');wait(pg)
    fill(pg,'name','أحمد علي');fill(pg,'nat','باكستاني');sel(pg,'typ','d');fill(pg,'rate','100');fill(pg,'md','30');fill(pg,'ot','15');pg.click('#b1');wait(pg,600)
    # --- client + project
    pg.click('.nav button[data-g=pj]');wait(pg);pg.click('[data-pt=c]');wait(pg);pg.click('#b1');wait(pg);fill(pg,'name','عميل الفيلا');fill(pg,'ph','055');pg.click('#b1');wait(pg,500)
    pg.click('[data-pt=p]');wait(pg);pg.click('#b1');wait(pg);fill(pg,'name','فيلا الرياض');fill(pg,'val','50000');pg.click('#b1');wait(pg,600)
    shot(pg,'08_projects')

    def goto_more(k):
        pg.click('.nav button[data-g=more]');wait(pg);pg.click(f'.rowl[data-g={k}]');wait(pg,500)
    def save_form():
        pg.click('#b1');wait(pg,700)
    B=lambda:pg.evaluate("calc()")
    # 1 expense (via home quick action)
    pg.click('.nav button[data-g=home]');wait(pg,500)
    pg.click('[data-q=exp]');wait(pg);fill(pg,'ttl','شراء أسمنت');fill(pg,'amt','500');pj=pg.eval_on_selector('#f_pid','e=>[...e.options].find(o=>o.value).value');sel(pg,'pid',pj);shot(pg,'09_form_exp');save_form()
    # 2 income to bank on project
    pg.click('[data-q=in]');wait(pg);fill(pg,'ttl','دفعة أولى');fill(pg,'amt','20000');sel(pg,'acct','bank');sel(pg,'pid',pj);save_form()
    # 3 income settling opening receivable (cash 1000)
    pg.click('[data-q=in]');wait(pg);fill(pg,'ttl','تحصيل قديم');fill(pg,'amt','1000');sel(pg,'fr','1');save_form()
    # 3b settle when nothing left? (recv=2000 so fine) -- over-settle test later
    # 4 statement 30000 issued
    pg.click('.nav button[data-g=pj]');wait(pg);pg.click('[data-pd]');wait(pg,500);shot(pg,'10_project_detail');pg.click('#b8');wait(pg,500)
    pg.fill('[data-k="0"][data-f="d"]','بلاط صالة');pg.fill('[data-k="0"][data-f="q"]','20');pg.fill('[data-k="0"][data-f="p"]','1500');pg.check('#x_iss');pg.click('#b1');wait(pg,700)
    # 5 advance + attendance
    pg.click('.nav button[data-g=wk]');wait(pg);pg.click('[data-adv]');wait(pg);fill(pg,'ttl','سلفة طارئة');fill(pg,'amt','50');save_form()
    pg.click('#b2');wait(pg);pg.select_option('#ap',pj);wait(pg,400);pg.click('[data-w]');wait(pg,500);shot(pg,'11_attendance')
    # 6 salary: prefilled?
    pg.click('.nav button[data-g=wk]');wait(pg);pg.click('[data-sal]');wait(pg,500)
    print('salary prefill amt/ded:',pg.input_value('#f_amt'),pg.input_value('#f_ded'));shot(pg,'12_form_salary');save_form()
    # 7 debts through ledger fab sheet
    goto_more('led');pg.click('#b1');wait(pg);shot(pg,'13_addmv_sheet');pg.click('[data-i="4"]');wait(pg);fill(pg,'ttl','مواد آجلة');fill(pg,'amt','1000');fill(pg,'party','مورد الحديد');save_form()
    pg.click('#b1');wait(pg);pg.click('[data-i="5"]');wait(pg);fill(pg,'ttl','سداد جزء');fill(pg,'amt','500');save_form()
    pg.click('#b1');wait(pg);pg.click('[data-i="5"]');wait(pg);fill(pg,'amt','99999');pg.click('#b1');wait(pg,300);print('over-pay error:',pg.inner_text('#e'));pg.click('#b2');wait(pg,400)
    pg.click('#b1');wait(pg);pg.click('[data-i="0"]');wait(pg);fill(pg,'amt','10');sel(pg,'fr','1');
    pg.click('#b1');wait(pg,300);print('settle form still open?',pg.locator('#e').count())
    wait(pg,500);shot(pg,'14_ledger')
    c=B();st=pg.evaluate("(async()=>{await loadD();const p=D.p[0];return {pst:pst(p),wst:wst(D.w[0])}})()")
    K=1000
    exp={'cash':9910*K,'bank':25000*K,'recv':1990*K,'debt':2500*K,'adv':0}
    assert c==exp,('balances',c,exp)                      # cash/bank/receivable/debt/advance rules
    P=st['pst'];assert P['rc']==20000*K and P['ex']==500*K and P['lb']==100*K,P
    assert P['pf']==P['rc']-P['ex']-P['lb']==19400*K       # real profit = received - expenses - labour
    assert P['cn']==19500*K                                 # net cash shown separately
    assert P['sd']==30000*K and P['out']==10000*K           # statement is informational: not in balances
    assert st['wst']=={'e':100*K,'pd':100*K,'ad':0,'due':0},st['wst']  # attendance -> dues, salary + advance deduction
    print('ALL ACCOUNTING ASSERTIONS PASSED')
    # ledger text
    print('LEDGER TEXT:',pg.inner_text('.card').replace('\n',' | ')[:900])
    # delete + undo
    n0=pg.evaluate("D.l.filter(x=>x.type==='exp').length");pg.click('[data-rd]');wait(pg,200);pg.click('.mdl [data-y]');wait(pg,500);shot(pg,'15_deleted_toast')
    n1=pg.evaluate("(async()=>{await loadD();return D.l.length})()");pg.click('.toast button');wait(pg,700);n2=pg.evaluate("(async()=>{await loadD();return D.l.length})()");print('rows after delete/undo:',n1,n2)
    assert not errs,errs
    print('no console errors')
    b.close()
