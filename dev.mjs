// Runs the whole project with one command: npm run diff
// It prepares what is missing (.env, packages, MongoDB), then starts the backend and the frontend.
import { spawn, spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { parseEnv } from 'node:util';

const root = import.meta.dirname;
const backend = path.join(root, 'backend');
const frontend = path.join(root, 'frontend');
const BREW_DATA = '/opt/homebrew/var/mongodb-yapp';

const log = (text) => console.log(`[yapp] ${text}`);
const fail = (text) => {
  console.error(`\n[yapp] ERROR: ${text}\n`);
  process.exit(1);
};

const canConnect = (port, host) =>
  new Promise((resolve) => {
    const socket = net.connect({ port, host });
    socket.once('connect', () => { socket.destroy(); resolve(true); });
    socket.once('error', () => resolve(false));
  });
const isPortOpen = async (port) =>
  (await canConnect(port, '127.0.0.1')) || (await canConnect(port, '::1'));

// 1. The .env file (an existing one is never changed)
const envFile = path.join(backend, '.env');
if (!existsSync(envFile)) {
  const text = readFileSync(path.join(backend, '.env.example'), 'utf8')
    .replace(/^MONGO_URL=.*$/m, 'MONGO_URL=mongodb://127.0.0.1:27020/yapp')
    .replace(/^JWT_SECRET=.*$/m, `JWT_SECRET=${randomBytes(48).toString('hex')}`);
  writeFileSync(envFile, text, { mode: 0o600 });
  log('Created backend/.env');
}
const env = parseEnv(readFileSync(envFile, 'utf8'));

// 2. The ports must be free
for (const [name, port] of [['backend', Number(env.PORT) || 3000], ['frontend', 5173]]) {
  if (await isPortOpen(port)) {
    fail(`Port ${port} (${name}) is already in use. Is the project running in another terminal?\n` +
      `       See what is using it: lsof -nP -iTCP:${port} -sTCP:LISTEN`);
  }
}

// 3. The packages, only when they are missing or package-lock.json is newer
for (const dir of [backend, frontend]) {
  const installed = path.join(dir, 'node_modules', '.package-lock.json');
  const lock = path.join(dir, 'package-lock.json');
  if (existsSync(installed) && statSync(installed).mtimeMs >= statSync(lock).mtimeMs) continue;
  log(`Installing ${path.basename(dir)} packages...`);
  const result = spawnSync('npm', ['ci', '--no-audit', '--no-fund'], { cwd: dir, stdio: 'inherit' });
  if (result.status !== 0) fail(`npm ci failed in ${path.basename(dir)}, read the message above`);
}

// 4. MongoDB, only when the URL is on this machine and nothing is running there
const local = env.MONGO_URL?.match(/^mongodb:\/\/(?:[^@/]*@)?(?:127\.0\.0\.1|localhost)(?::(\d+))?(?:[/?]|$)/);
if (local) {
  const port = Number(local[1]) || 27017;
  if (!(await isPortOpen(port))) {
    const data = existsSync(BREW_DATA) ? BREW_DATA : path.join(root, '.mongo-data');
    mkdirSync(data, { recursive: true });
    const logFile = path.join(data, 'mongod.log');
    log(`Starting MongoDB on port ${port}...`);
    // --fork returns only after MongoDB is ready
    const result = spawnSync('mongod', [
      '--dbpath', data, '--port', String(port), '--bind_ip', '127.0.0.1',
      '--fork', '--logpath', logFile, '--logappend',
    ], { encoding: 'utf8' });
    if (result.error) fail('mongod was not found, install MongoDB first');
    if (result.status !== 0) fail(`MongoDB did not start, see ${logFile}\n${result.stdout}${result.stderr}`);
  }
}

// 5. Run both. Each one gets its own process group, so Ctrl+C closes everything it started
const children = [backend, frontend].map((cwd) =>
  spawn('npm', ['run', 'dev'], { cwd, stdio: ['ignore', 'inherit', 'inherit'], detached: true }));

let stopping = false;
const stop = (code) => {
  if (stopping) return;
  stopping = true;
  for (const child of children) {
    try { process.kill(-child.pid, 'SIGTERM'); } catch { /* already closed */ }
  }
  process.exitCode = code;
};
for (const child of children) child.on('exit', (code) => stop(code ?? 1));
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(signal, () => stop(0));

log('Open http://localhost:5173  (Ctrl+C to stop)');
