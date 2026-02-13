import { execSync } from 'node:child_process';
import fs from 'node:fs';

const ext = process.platform === 'win32' ? '.exe' : '';

const targetTriple = execSync('rustc --print host-tuple').toString().trim();
if (!targetTriple) {
  console.error('Failed to determine platform target triple');
}
// TODO: create `src-tauri/binaries` dir
fs.renameSync(
  `tb-sidecar${ext}`,
  `../src-tauri/binaries/tb-sidecar-${targetTriple}${ext}`
);
