import sys
sys.argv.append('Room')
exec(open('evidence.py').read().rsplit('\nexecute()',1)[0])
openScope('成員',False,True)
row('Maya Chen').click();row('禁言一小時').click();confirm()
start(actor='maya');btn('週末走讀');wait(600)
print(t.locator('body').inner_text()[-110:])
assert not t.locator('.compose textarea:enabled').count()
openScope('成員');row('Maya Chen').click();row('解除禁言').click();confirm()
start(actor='maya');btn('週末走讀');wait(500);send('現在可以發言');wait(500)
assert t.locator('.flow .bubble').filter(has_text='現在可以發言').count()==1
start();btn('週末走讀');wait(500)
assert t.locator('.flow .bubble').filter(has_text='現在可以發言').count()==1
print('PASS Maya muted, unmuted, sent; Alex sees exactly one message')
assert not errors
b.close()
