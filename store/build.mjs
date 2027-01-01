// Builds the packages for the stores: node store/build.mjs
// The manifest in the repository works in every browser. Each store gets only the keys its browser knows.
import { execSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));

const { background, browser_specific_settings, minimum_chrome_version, ...common } = JSON.parse(
  readFileSync('manifest.json', 'utf8'),
);
const manifests = {
  chrome: { ...common, minimum_chrome_version, background: { service_worker: background.service_worker } },
  firefox: { ...common, browser_specific_settings, background: { scripts: background.scripts } },
};

rmSync('dist', { recursive: true, force: true });
for (const [browser, manifest] of Object.entries(manifests)) {
  const dir = `dist/${browser}`;
  mkdirSync(dir, { recursive: true });
  for (const path of ['_locales', 'icons', 'background.js', 'content.css', 'content.js', 'options.html', 'options.js']) {
    cpSync(path, `${dir}/${path}`, { recursive: true });
  }
  writeFileSync(`${dir}/manifest.json`, JSON.stringify(manifest, null, 2));
  execSync(
    `npx --yes web-ext@10 build --source-dir ${dir} --artifacts-dir dist --filename ${browser}-${manifest.version}.zip`,
    { stdio: 'inherit' },
  );
}
