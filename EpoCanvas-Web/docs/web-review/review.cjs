// Run after npm run build:web. Only the isolated loopback application is reachable.
// This runner never starts an external service, copies a credential or accepts user data.
'use strict';
const fs = require('node:fs'), path = require('node:path'), http = require('node:http'), assert = require('node:assert/strict');
const { chromium } = require('@playwright/test');
const src = path.resolve(__dirname, '../../build/web');
assert(fs.existsSync(path.join(src, 'build-identity.json')), 'Run npm run build:web first');
const caps = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'epocanvas-check-')) + path.sep;
fs.mkdirSync(path.join(caps, 'browser'));
const dir = path.join(caps, 'frozen');
fs.cpSync(src, dir, { recursive: true });
console.log('Output', caps);
const mime = { svg: 'image/svg+xml', css: 'text/css', js: 'application/javascript', json: 'application/json', html: 'text/html', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', woff2: 'font/woff2' };
const server = http.createServer((req, res) => {
    try {
        const u = decodeURIComponent(req.url.split('?')[0]).replace(/^\/assets\//, '/web/assets/');
        assert(req.method === 'GET' && u.startsWith('/web/'));
        const f = fs.realpathSync(path.resolve(dir, u.slice(5) || 'index.html'));
        assert(f.startsWith(fs.realpathSync(dir) + path.sep) && fs.statSync(f).isFile());
        res.setHeader('Content-Type', mime[path.extname(f).slice(1)] || 'application/octet-stream');
        res.end(fs.readFileSync(f));
    }
    catch {
        res.statusCode = 404;
        res.end();
    }
});
async function run() {
    await new Promise(ok => server.listen(0, '127.0.0.1', ok));
    const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
    try {
        const p = await b.newPage({ viewport: { width: 1440, height: 900 }, locale: 'en-US', timezoneId: 'Asia/Taipei', serviceWorkers: 'block' });
        const base = 'http://127.0.0.1:' + server.address().port + '/web/';
        const l = s => p.locator(s), log = console.log;
        const by = (role, name) => p.getByRole(role, { name, exact: true }), button = n => by('button', n), click = n => button(n).click();
        p.setDefaultTimeout(20000);
        const crypto = require('node:crypto'), mainsel = l('.workspace-main'), cm = l('textarea'), d = l('[role=dialog]'), nav = l('.settings-navigation'), rail = l('.organization-rail'), ctl = async (n) => rail.getByRole('button', { name: n, exact: true }).click(), tab = async (n) => nav.getByRole('button', { name: new RegExp('^' + n, 'i') }).click(), mainclick = async (n) => mainsel.getByRole('button', { name: n, exact: true }).click(), until = async (s) => l(s).first().waitFor({ state: 'visible' }), esc = async () => {
            await p.keyboard.press('Escape');
            await d.waitFor({ state: 'detached' });
        }, shows = async (x, re) => assert.match(await x.innerText(), re), openGroup = () => ctl('Open Group Harbor Collective'), channel = n => l('.channel-row').filter({ hasText: n }).first().click(), launch = async () => {
            await p.goto(base);
            await until('.conversation-row');
        };
        let evidence = [], fail = [], errors = [], sha = f => crypto.createHash('sha256').update(fs.readFileSync(path.join(dir, f))).digest('hex'), meta = JSON.parse(fs.readFileSync(path.join(dir, 'build-identity.json'))), buildFiles = fs.readdirSync(path.join(dir, 'assets')).filter(s => /^index-.*(js|css)$/.test(s)).map(s => 'assets/' + s);
        await p.route('**/*', r => r.request().url().startsWith(new URL(base).origin + '/') ? r.continue() : r.abort());
        p.on('pageerror', e => errors.push(e.message));
        p.on('response', r => { if (r.status() >= 400)
            errors.push(r.status() + ' ' + new URL(r.url()).pathname); });
        // Each case reloads the built product to create a fresh synthetic account projection.
        let task = async (id, ids, detail, job) => {
            try {
                await launch();
                await job();
                await p.waitForTimeout(180);
                assert((await l('body').innerText()).includes('TEST ONLY'));
                assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
                let image = 'browser/' + id + '.jpg';
                await p.screenshot({ path: caps + image, type: 'jpeg', quality: 84 });
                evidence.push({ id, task_ids: ids.split(' '), observed: detail, image });
                log(id, 'ok');
            }
            catch (e) {
                log(id, 'failed', id === 'B17' ? e.name : e.message.slice(0, 440));
                fail.push(id);
            }
        };

        await task('B01', 'E01 M01 M03 M06', '首次进入出现双语测试标识。检索不存在词后重置，输入繁体消息并发送。当前会话最后一条取得来源接纳，未当作已读。', async () => {
            await shows(l('.demo-boundary'), /僅供演示／測試 · TEST ONLY/);
            await l('input[type=search]').first().fill('zzz-nobody-this-id');
            await click('Reset search and filters');
            await until('textarea');
            await cm.fill('沿海那張，放在展覽入口好嗎？');
            await cm.press('Enter');
            await l('.message-row').last().locator('[data-state="send.source-admitted"]').waitFor({ state: 'visible' });
            assert.equal(await cm.inputValue(), '');
        });

        await task('B02', 'G01 G02 G03 G04', 'Harbor → 收合并重开 Projects → summer-exhibition，检查群组无输入框、频道可写、有成员列表。有效权限显示可发送、不可管理。', async () => {
            await openGroup();
            await until('.group-overview');
            assert.equal(await cm.count(), 0);
            await click('Collapse Projects');
            await click('Expand Projects');
            await channel('summer-exhibition');
            await until('textarea');
            await click('Members and access');
            await until('.member-list');
            await d.getByRole('button', { name: 'Your access' }).click();
            await until('.permission-list');
            let rights = await l('.permission-list > div').allInnerTexts();
            assert(rights.some(s => s.includes('Send messages') && s.includes('Allowed')));
            assert(rights.some(s => s.includes('Manage members') && s.includes('Not allowed')));
        });

        await task('B03', 'G01 G03 G04', '在 Harbor、Weekend People 间反复选择，再进入 announcements。只读提示可见，编辑器不存在。', async () => {
            await openGroup();
            await ctl('Open Group Weekend People');
            await shows(l('.group-overview'), /Weekend People/);
            await openGroup();
            await channel('announcements');
            await until('.composer-gate.read-only');
            assert.equal(await cm.count(), 0);
        });
        const agree = async () => {
            await openGroup();
            await channel('introductions');
            await d.waitFor();
            assert.equal(await d.locator('.consent-full-copy p').count(), 2);
            assert(await d.getByRole('button', { name: /我已知情/ }).isDisabled());
            await d.getByRole('checkbox').check();
            await d.getByRole('button', { name: /我已知情/ }).click();
            await d.waitFor({ state: 'detached' });
            await until('textarea');
        };

        await task('B04', 'C01 C02 M05 X01', '先检查未勾选时接受按钮禁用及双语段落共两项。主动接受后输入草稿，从输入区、标题两次查看并关闭，草稿未丢失且编辑器仍可用。', async () => {
            await agree();
            await cm.fill('下週四先看紙樣');
            for (const i of ['.composer-privacy button', '.scope-strip button']) {
                await l(i).first().click();
                await d.waitFor();
                assert.equal(await d.getByRole('checkbox').count(), 0);
                await esc();
                assert.equal(await cm.inputValue(), '下週四先看紙樣');
                assert(await cm.isEnabled());
            }
        });

        await task('B05', 'C01', '在首次披露中不勾选，使用 Esc 退出。正文范围仍有可读提醒，编辑框未开放。', async () => {
            await openGroup();
            await channel('introductions');
            await d.waitFor();
            await esc();
            await until('.scope-strip');
            assert.equal(await cm.count(), 0);
        });

        await task('B06', 'C03', '收到测试 ACK 后，从披露页选择退出频道，确认回到群组概览，频道引用和输入框均撤下。', async () => {
            await agree();
            await l('.composer-privacy button').first().click();
            await click('Leave this channel');
            await until('.group-overview');
            assert.equal(await l('.channel-row').filter({ hasText: 'introductions' }).count(), 0);
            assert.equal(await cm.count(), 0);
        });

        await task('B07', 'S01 S02', '安全中心打开第四轴。详情保有 4 个独立分区，检查防回滚边界。', async () => {
            await ctl('Security');
            await until('.security-trust-row');
            await l('.security-trust-row').last().click();
            await until('.verification-fact');
            assert.equal(await l('.verification-fact').count(), 4);
            await until('.rollback-scope');
        });

        await task('B08', 'S03 S04 S05 X01', '打开 Pixel 的撤销与擦除审阅。两次确认按钮起始均禁用，分别取消，没有发送请求。', async () => {
            await ctl('Security');
            await tab('Devices');
            await l('.security-device-row').filter({ hasText: 'Pixel' }).click();
            for (let [k, j] of [['Revoke device', 'Confirm revocation'], ['Request remote wipe', 'Send wipe request']]) {
                await mainclick(k);
                await d.waitFor();
                await shows(d, /Pixel/);
                assert(await button(j).isDisabled());
                await esc();
            }
        });

        await task('B09', 'R01 R02 R03', '查询 SHBF 资格，核查备份完成后进入还原审阅。未确认发布还原数据。', async () => {
            await ctl('Security');
            await tab('Backup');
            await mainsel.getByRole('button', { name: /Server-hosted/ }).click();
            await click('Check eligibility');
            await shows(d, /Met · synthetic only/);
            await shows(d, /Not supplied/);
            await shows(d, /Not confirmed/);
            if(await d.locator('img[src*=shbf]').count()) throw Error('Hosting badge shown before enrollment');
            await esc();
            await mainclick('Verify backup');
            await button('Review restore').click({ timeout: 11500 });
            await button('Restore this backup').waitFor();
        });

        await task('B10', 'R04 A06', '账号恢复 → 受管恢复。检查受管资格限制，并从允许入口返回备份。', async () => {
            await ctl('Settings');
            await tab('Account');
            await mainclick('Account recovery');
            await mainsel.getByRole('button', { name: /Managed recovery/ }).click();
            await shows(mainsel, /unavailable|separate|qualified/i);
            await mainclick('View backup & restore');
            await until('.security-actions');
        });

        await task('B11', 'R06 R07', '核对旧操作后准备新设备，打开切换审阅，确认未勾选时不可提交，然后退出。', async () => {
            await ctl('Security');
            await tab('Move from');
            await mainclick('Inspect original operations');
            await mainclick('Inspect migration plan');
            await mainclick('Prepare new device');
            await mainclick('Review cutover');
            await d.waitFor();
            assert(await button('Confirm cutover').isDisabled());
            await esc();
        });

        await task('B12', 'A07 S01', '在私聊里输入未保存文字，进入安全中心锁定。锁定期间无会话行、编辑框或测试联系人。', async () => {
            await cm.fill('合成文字');
            await ctl('Security');
            await mainclick('Lock session');
            await until('.lock-cover');
            assert.equal(await l('textarea,.conversation-row,.message-row').count(), 0);
            assert(!/Maya Chen|合成文字/.test(await l('body').innerText()));
        });

        await task('B13', 'F01 F02 F03', '打开合成附件，下载后暂停、续传，开启受限文本并关闭，再展开来源详情。', async () => {
            await click('Open attachment');
            await click('Download synthetic attachment');
            await click('Pause transfer');
            await click('Resume transfer');
            await button('Open preview').click({ timeout: 17500 });
            await until('.isolated-preview');
            await l('.isolated-preview button').first().click();
            await p.getByText('File source details', { exact: true }).click();
            await until('.source-axes');
        });

        await task('B14', 'P03 P04', '设置深色及紧凑，开启再关闭高对比。检查深色与密度仍在。', async () => {
            await ctl('Settings');
            await tab('Appearance');
            await l('label').filter({ hasText: /^Dark/ }).first().click();
            await l('.ec-segmented label').filter({ hasText: 'Compact' }).click();
            await tab('Accessibility');
            await by('switch', 'High contrast').click();
            assert.equal(await l('html').getAttribute('data-theme'), 'contrast');
            await by('switch', 'High contrast').click();
            assert.equal(await l('html').getAttribute('data-theme'), 'dark');
            assert.equal(await l('.experience-app').getAttribute('data-density'), 'compact');
            await tab('Appearance');
        });

        await task('B15', 'A04', '检查配对比对倒数，取消弹窗返回。合成继续比对、转移、启用，在连接设备页检查观察期提示。', async () => {
            await ctl('Security');
            await tab('Link a device');
            await mainclick('Start linking');
            await until('.security-pairing-expiry');
            await click('Cancel linking');
            await esc();
            await click('Continue synthetic comparison');
            await click('Transfer to this device');
            await click('Activate this new device');
            await until('.conversation-row');
            await ctl('Security');
            await tab('Link a device');
            await button('Link another device').waitFor();
            await shows(mainsel, /observation period starts now/);
        });

        await task('B16', 'A07', '手动锁定后本机解锁，返回有资格的私聊。', async () => {
            await ctl('Security');
            await mainclick('Lock session');
            await until('.lock-cover');
            await click('Unlock session');
            await ctl('Private chats');
            await until('.conversation-row');
            await until('textarea');
        });

        await task('B17', 'R05', '只在合成复看中检查仪式容器出现。关闭后容器与标签撤下，轮替操作要求受保护的原生端。', async () => {
            await ctl('Security');
            await tab('Recovery key');
            await mainclick('Review recovery words');
            await until('.security-word-ceremony');
            await click('Close and clear');
            assert.equal(await l('.security-word-ceremony').count(), 0);
            await mainsel.getByRole('button', { name: /Rotate recovery key/ }).click();
            await shows(d, /A qualified native owner is required/);
        });
        const pixel = async () => {
            await ctl('Security');
            await tab('Devices');
            await l('.security-device-row').filter({ hasText: 'Pixel' }).click();
        };

        await task('B18', 'S03 S05', '仅对合成 Pixel 请求擦除，检查同步撤销、待接收、命令交付及最终结果未知。无物理擦除成功声明。', async () => {
            await pixel();
            await mainclick('Request remote wipe');
            await d.getByRole('checkbox').check();
            await click('Send wipe request');
            await button('Requested').waitFor();
            assert(await button('Revoked').isDisabled());
            await shows(mainsel, /Waiting for the device to retrieve/);
            await p.waitForFunction(() => Array.from(document.querySelectorAll('button')).some(b => b.disabled && b.textContent === 'Command delivered'), null, { polling: 50 });
            await button('Outcome unknown').waitFor({ timeout: 6500 });
            assert(await button('Revoked').isDisabled());
            assert(await button('Outcome unknown').isDisabled());
        });

        await task('B19', 'S04', '仅对合成 Pixel 确认撤销，再次撤销不可用。', async () => {
            await pixel();
            await mainclick('Revoke device');
            await d.getByRole('checkbox').check();
            await click('Confirm revocation');
            await button('Revoked').waitFor();
            assert(await button('Revoked').isDisabled());
        });

        await task('B20', 'R06', '合成迁移选择替换，核对后切换。检查历史导入与合成会话分别展示。', async () => {
            await ctl('Security');
            await tab('Move from');
            await mainclick('Inspect migration plan');
            await mainclick('Prepare new device');
            await p.getByText('Replace the source device', { exact: true }).click();
            await mainclick('Review cutover');
            await d.getByRole('checkbox').check();
            await click('Confirm cutover');
            await shows(mainsel, /Synthetic cutover confirmed/);
            await shows(mainsel, /History import/);
        });

        await task('B21', 'S04 A07', '合成当前工作站确认撤销后锁定。本机解锁后查看私聊，非空输入时发送仍被禁用。', async () => {
            await ctl('Security');
            await tab('Devices');
            await l('.security-device-row').filter({ hasText: 'workstation' }).click();
            await mainclick('Revoke device');
            await shows(d, /Your current session will lock immediately/);
            await d.getByRole('checkbox').check();
            await click('Confirm revocation');
            await until('.lock-cover');
            await click('Unlock session');
            await ctl('Private chats');
            await cm.fill('僅供合成測試');
            assert(await l('.send-button').isDisabled());
            await shows(mainsel, /retired/);
        });

        await task('B22', 'R01 R02', '合成备份核对后，对还原执行取消、再审阅、确认，最终锁定。', async () => {
            await ctl('Security');
            await tab('Backup');
            await mainclick('Verify backup');
            await button('Review restore').click({ timeout: 11000 });
            await click('Restore this backup');
            assert(await button('Confirm restore').isDisabled());
            await esc();
            await click('Restore this backup');
            await d.getByRole('checkbox').check();
            await click('Confirm restore');
            await until('.lock-cover');
        });

        await task('B23', 'P01 P02 M06', '先改用 Ctrl + Enter 发送，再切换正体中文。私聊中回车只换行，Ctrl + Enter 收到合成来源接纳。', async () => {
            await ctl('Settings');
            await tab('General');
            await p.getByText('Ctrl / ⌘ + Enter to send', { exact: true }).click();
            await by('combobox', 'Interface language').selectOption('zh-Hant');
            await ctl('私人對話');
            await cm.fill('林間那張，要來掛在牆上嗎？');
            await cm.press('Enter');
            assert((await cm.inputValue()).includes('\n'));
            await cm.press('Control+Enter');
            await l('.message-row').last().locator('[data-state="send.source-admitted"]').waitFor({ state: 'visible' });
            assert.equal(await cm.inputValue(), '');
        });
        const manage = async (name) => {
            await openGroup();
            if (name)
                await channel(name);
            await click(name ? 'Members and access' : 'Members & access');
            await d.getByRole('button', { name: 'Manage', exact: true }).click();
            await until('.organization-editor');
        };
        const confirmChange = async () => {
            await click('Review change');
            await until('.change-review');
            assert(await button('Confirm change').isDisabled());
            await l('.change-review input[type=checkbox]').check();
            await click('Confirm change');
            await l('.change-review').waitFor({ state: 'detached' });
        };

        await task('B24', 'G06', '在 Harbor 管理页输入 iris，核对审阅目标，取消后再提交。检查邀请未自动给予成员资格的结果。', async () => {
            await manage();
            await d.getByRole('textbox', { name: /Synthetic contact ID/ }).fill('iris');
            await click('Review change');
            await shows(l('.change-review'), /Iris/);
            await l('.change-review').getByRole('button', { name: 'Cancel' }).click();
            await d.getByRole('textbox', { name: /Synthetic contact ID/ }).fill('iris');
            await confirmChange();
            await shows(d, /No membership granted/);
        });

        await task('B25', 'G07 G02', '合成群组把 Projects 重命名，提交后确认导航名称更新，原频道仍在。', async () => {
            await manage();
            await click('Space layout');
            await d.locator('select').selectOption({ label: 'Projects' });
            await d.getByRole('textbox', { name: 'Display name' }).fill('Exhibitions');
            await confirmChange();
            await esc();
            await button('Collapse Exhibitions').waitFor();
            await until('.channel-row');
        });

        await task('B26', 'G08', '在本人有独立管理权限的 website-refresh 提交频道改名，确认列表可见新名称。', async () => {
            await manage('website-refresh');
            await click('Channel details');
            await d.getByRole('textbox', { name: 'Channel name' }).fill('website-spring');
            await confirmChange();
            await esc();
            await l('.channel-row').filter({ hasText: 'website-spring' }).first().waitFor();
        });

        await task('B27', 'G08', '在 website-refresh 提交半公开提案。检查提案未改变当前保密模式及提醒。', async () => {
            await manage('website-refresh');
            await click('Privacy proposal');
            await d.locator('select').selectOption('semi-public');
            await d.getByRole('textbox', { name: 'Proposal reason' }).fill('Local review');
            await confirmChange();
            await shows(d, /Privacy did not change/);
            await esc();
            await shows(mainsel, /E2EE/);
            assert.equal(await l('.composer-privacy').count(), 0);
            await until('textarea');
        });
        log('errors', errors);
        let result = { report: '独立浏览器观察，仅适用于下列资源指纹和已执行交互。', build: meta, assets: Object.fromEntries(buildFiles.map(f => [f, sha(f)])), browser: b.version(), viewport: '1440 × 900', locale: 'en-US', tz: 'Asia/Taipei', fixture: 'community · isolated local', evidence, fail, errors };
        fs.writeFileSync(caps + 'observations.json', JSON.stringify(result, null, 2) + '\n');
        if (errors.length || fail.length)
            process.exitCode = 1;
    }
    finally {
        await b.close();
    }
}
run().catch(e => { console.error(e); process.exitCode = 1; }).finally(() => { server.close(); fs.rmSync(dir, { recursive: true, force: true }); });
