import { spawn } from 'node:child_process';
const run = (command, args, env = process.env) => new Promise((resolve, reject) => {
  const child = spawn(command, args, { stdio: 'inherit', env });
  child.on('error', reject); child.on('exit', (code) => resolve(code ?? 1));
});
for (const task of ['lint','typecheck','build','qa:translation','qa:language-registry','qa:universal-domain']) {
  const code = await run('npm', ['run', task]); if (code) process.exit(code);
}
let server;
const env = { ...process.env, QA_BASE_URL: process.env.QA_BASE_URL ?? 'http://127.0.0.1:3010' };
try {
  if (!process.env.QA_BASE_URL) {
    server = spawn(process.execPath, ['node_modules/next/dist/bin/next','start','--port','3010'], { stdio: 'inherit' });
    let ready = false;
    for (let attempt=0; attempt<50; attempt++) {
      try { const response = await fetch(`${env.QA_BASE_URL}/en`); if (response.ok) { ready=true; break; } } catch {}
      await new Promise((resolve)=>setTimeout(resolve,200));
    }
    if (!ready) throw new Error('Local server readiness failed');
  }
  for (const task of ['qa:language-leakage','qa:browser','qa:customer-copy','qa:universal','qa:language-switch','qa:pixel','qa:logo','qa:favicon','qa:performance','qa:motion']) {
    const code = await run('npm',['run',task],env); if (code) process.exitCode=1;
    if (code) break;
  }
  if (!process.exitCode) {
    console.log('LOCAL 15 LANGUAGE AUTO QA = PASS');
    if (process.env.QA_LIVE_URL) {
      const code=await run('npm',['run','qa:live']); if (code) process.exitCode=code;
    } else {
      console.error('BLOCKED — LIVE QA REQUIRED: local success does not satisfy the release gate');
      process.exitCode=2;
    }
  }
} finally { server?.kill('SIGTERM'); }
