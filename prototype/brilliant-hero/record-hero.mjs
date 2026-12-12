// مسجّل فيديو ٦٠fps من صفحة المعاينة، من غير مكتبات.
// بيشغّل Chrome headless، بيوقف الأنيميشن كله، وبيقدّم الزمن فريم فريم بالكود،
// فكل فريم مضبوط بالمللي ثانية. مفيش تسجيل شاشة ولا jitter.
//
// الاستخدام:
//   node record-hero.mjs --url "http://127.0.0.1:5179/prototype/brilliant-hero/index.html?record=1" \
//        --out /tmp/frames-desktop --width 1280 --height 800 --duration 12000 --fps 60 --mode desktop

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const args = Object.fromEntries(process.argv.slice(2).reduce((pairs, item, i, all) => {
    if (item.startsWith('--')) pairs.push([item.slice(2), all[i + 1]]);
    return pairs;
}, []));

const URL_ = args.url;
const OUT = args.out;
const W = Number(args.width || 1280);
const H = Number(args.height || 800);
const DURATION = Number(args.duration || 12000);
const FPS = Number(args.fps || 60);
const MODE = args.mode || 'desktop';
const PORT = Number(args.port || 9333);
const SCROLL = MODE === 'mobile' ? 430 : 480;

fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const lerp = (a, b, p) => a + (b - a) * Math.max(0, Math.min(1, p));
const ramp = (t, start, end) => Math.max(0, Math.min(1, (t - start) / (end - start)));
const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);

const chrome = spawn('google-chrome', [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=/tmp/bh-chrome-${PORT}`,
    '--hide-scrollbars',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--force-device-scale-factor=1',
    '--font-render-hinting=none',
    '--disable-lcd-text',
    'about:blank',
], { stdio: 'ignore' });

let ws;
let seq = 0;
const pending = new Map();

function send(method, params = {}) {
    const id = ++seq;
    return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
        setTimeout(() => {
            if (pending.has(id)) {
                pending.delete(id);
                reject(new Error(`timeout: ${method}`));
            }
        }, 60000);
    });
}

async function evaluate(expression) {
    const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails.exception || result.exceptionDetails));
    return result.result.value;
}

function timeline(t, marks) {
    const student = marks.s;
    const teacher = marks.t;
    const state = {};

    state.hs = t < 3400 ? 0 : t < 4400 ? ramp(t, 3400, 3650) : 0;
    state.ht = t < 4400 ? 0 : t < 5400 ? ramp(t, 4700, 4950) : 0;
    state.press = t >= 5600 && t < 6100 ? ramp(t, 5600, 5720) : 0;
    if (t >= 6100 && t < 6450) state.press = 1 - ramp(t, 6100, 6280);

    let cx = student[0] + 150;
    let cy = student[1] + 120;
    let alpha = 0;
    if (t >= 2900 && t < 6700) {
        alpha = ramp(t, 2900, 3100);
        if (t < 3400) {
            const p = ease(ramp(t, 2950, 3400));
            cx = lerp(student[0] + 150, student[0], p);
            cy = lerp(student[1] + 120, student[1], p);
        } else if (t < 4400) {
            cx = student[0];
            cy = student[1];
        } else if (t < 5400) {
            const p = ease(ramp(t, 4450, 4700));
            cx = lerp(student[0], teacher[0], p);
            cy = lerp(student[1], teacher[1], p);
        } else {
            const p = ease(ramp(t, 5450, 5700));
            cx = lerp(teacher[0], student[0], p);
            cy = lerp(teacher[1], student[1], p);
        }
        if (t > 6300) alpha = 1 - ramp(t, 6300, 6500);
    }
    state.cursor = [Math.round(cx), Math.round(cy), Number(alpha.toFixed(3))];

    state.scroll = t < 7200 ? 0 : Math.round(SCROLL * ease(ramp(t, 7200, 9600)));
    return state;
}

async function main() {
    let ready = false;
    for (let i = 0; i < 100 && !ready; i += 1) {
        try {
            const response = await fetch(`http://127.0.0.1:${PORT}/json/version`);
            ready = response.ok;
        } catch {
            await sleep(200);
        }
    }
    if (!ready) throw new Error('chrome did not start');

    const target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
    ws = new WebSocket(target.webSocketDebuggerUrl);
    ws.addEventListener('message', (event) => {
        const message = JSON.parse(event.data);
        if (message.id && pending.has(message.id)) {
            const { resolve, reject } = pending.get(message.id);
            pending.delete(message.id);
            if (message.error) reject(new Error(JSON.stringify(message.error)));
            else resolve(message.result);
        }
    });
    await new Promise((resolve, reject) => {
        ws.addEventListener('open', resolve, { once: true });
        ws.addEventListener('error', reject, { once: true });
    });

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', {
        width: W, height: H, deviceScaleFactor: 1, mobile: MODE === 'mobile',
    });
    await send('Page.navigate', { url: URL_ });
    await sleep(1200);
    await evaluate('document.fonts.ready.then(() => [...document.images].every((image) => image.complete))');
    await sleep(400);

    const marks = await evaluate(`(() => {
        const center = (node) => { const box = node.getBoundingClientRect(); return [Math.round(box.x + box.width / 2), Math.round(box.y + box.height / 2)]; };
        return {
            s: center(document.querySelector('[data-btn="student"]')),
            t: center(document.querySelector('[data-btn="teacher"]')),
            ready: typeof window.__seek === 'function',
        };
    })()`);
    if (!marks.ready) throw new Error('__seek missing — is the page in record mode?');
    console.log('marks', JSON.stringify(marks));

    const total = Math.round((DURATION / 1000) * FPS);
    const started = Date.now();
    for (let frame = 0; frame < total; frame += 1) {
        const t = Math.round((frame * 1000) / FPS);
        const state = timeline(t, marks);
        await evaluate(`window.__seek(${t}, ${JSON.stringify(state)})`);
        const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 88, captureBeyondViewport: false });
        fs.writeFileSync(path.join(OUT, `f${String(frame).padStart(5, '0')}.jpg`), Buffer.from(shot.data, 'base64'));
        if (frame === 0 || frame % 120 === 0) {
            const rate = (frame + 1) / ((Date.now() - started) / 1000);
            console.log(`frame ${frame}/${total}  ${rate.toFixed(1)} fps capture`);
        }
    }
    console.log(`done ${total} frames in ${((Date.now() - started) / 1000).toFixed(1)}s`);
}

main()
    .catch((error) => {
        console.error('recorder failed:', error.message);
        process.exitCode = 1;
    })
    .finally(async () => {
        try { ws?.close(); } catch { /* ignore */ }
        chrome.kill('SIGKILL');
        await sleep(200);
    });
