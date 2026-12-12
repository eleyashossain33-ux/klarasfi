import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9229;
const OUT_DIR = path.resolve('store_assets/screenshots');
const UPLOADS_DIR =
  'C:\\Users\\ELEYAS HOSSAIN\\.gemini\\antigravity\\brain\\aff95dde-18d7-4119-a430-7680e9b8a883\\browser_sandbox\\uploads';

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const userDataDir = path.resolve('store_assets/.chrome_tmp');
fs.mkdirSync(userDataDir, { recursive: true });

const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${userDataDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--window-size=430,932',
    'about:blank',
  ],
  { stdio: 'ignore' }
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getWsUrl() {
  for (let i = 0; i < 30; i += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const targets = await res.json();
      const page = targets.find((t) => t.type === 'page');
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {
      // wait
    }
    await sleep(250);
  }
  throw new Error('Chrome CDP did not start');
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 1;
    this.pending = new Map();
  }
  connect() {
    return new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
      this.ws.addEventListener('message', (ev) => {
        const msg = JSON.parse(ev.data);
        if (msg.id && this.pending.has(msg.id)) {
          const { res, rej } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) rej(new Error(msg.error.message));
          else res(msg.result);
        }
      });
    });
  }
  send(method, params = {}) {
    const id = this.id++;
    return new Promise((res, rej) => {
      this.pending.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expr) {
    const out = await this.send('Runtime.evaluate', {
      expression: expr,
      returnByValue: true,
      awaitPromise: true,
    });
    return out?.result?.value;
  }
  async snap(filename) {
    await sleep(450);
    const { data } = await this.send('Page.captureScreenshot', { format: 'png' });
    const buf = Buffer.from(data, 'base64');
    fs.writeFileSync(path.join(OUT_DIR, filename), buf);
    fs.writeFileSync(path.join(UPLOADS_DIR, filename), buf);
    console.log(`Saved ${filename} (${buf.length} bytes)`);
  }
  close() {
    this.ws.close();
  }
}

try {
  const wsUrl = await getWsUrl();
  const cdp = new CDP(wsUrl);
  await cdp.connect();
  await cdp.send('Page.enable');
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 430,
    height: 932,
    deviceScaleFactor: 3,
    mobile: true,
  });

  await cdp.send('Page.navigate', { url: 'http://127.0.0.1:5173/' });
  await sleep(1400);
  await cdp.eval('localStorage.clear(); location.reload();');
  await sleep(1400);

  // 1. Language picker onboarding
  await cdp.snap('01-languages.png');

  // Click English
  await cdp.eval(`
    (() => {
      const btn = [...document.querySelectorAll('.lang-tile')].find(b => b.textContent.includes('English'));
      if (btn) btn.click();
    })()
  `);
  await sleep(400);

  // 2. Dashboard + Daily Challenge
  await cdp.snap('02-dashboard.png');

  // 3. Svea Voice AI Coach
  await cdp.eval(`
    (() => {
      const btn = [...document.querySelectorAll('button, div.card')].find(b => b.textContent.includes('Start Voice Chat'));
      if (btn) btn.click();
    })()
  `);
  await cdp.snap('03-day1-basics.png');

  // Close Voice AI & open Learn -> Match & Build
  await cdp.eval(`
    (() => {
      const closeBtn = document.querySelector('button[aria-label="Close Voice Coach"]');
      if (closeBtn) closeBtn.click();
    })()
  `);
  await sleep(250);
  await cdp.eval(`
    (() => {
      const btns = [...document.querySelectorAll('.mobile-nav-btn')];
      if (btns[1]) btns[1].click();
    })()
  `);
  await sleep(300);
  await cdp.eval(`
    (() => {
      const btn = [...document.querySelectorAll('.seg-btn')].find(b => b.textContent.includes('Match & Build'));
      if (btn) btn.click();
    })()
  `);
  await cdp.snap('04-writing-v2.png');

  // 5. Paywall Modal
  await cdp.eval(`
    (() => {
      const btn = [...document.querySelectorAll('header button')].find(b => b.textContent.includes('Pro'));
      if (btn) btn.click();
    })()
  `);
  await cdp.snap('05-paywall.png');

  cdp.close();
} finally {
  chrome.kill();
  fs.rmSync(userDataDir, { recursive: true, force: true });
}
