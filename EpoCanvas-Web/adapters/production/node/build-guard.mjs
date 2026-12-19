import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

if (process.platform !== 'linux') throw Error('Linux guard build only; no cross-platform qualification is inferred.');
const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../../..');
const args = process.argv.slice(2);
if (args.length !== 2 || args[0] !== '--node-include') throw Error('Usage: node adapters/production/node/build-guard.mjs --node-include /absolute/verified/node/include/node');
const include = resolve(args[1]);
if (!existsSync(resolve(include, 'node_api.h'))) throw Error('Verified Node-API headers not found. Use matching official Node release headers.');
const out = resolve(root, 'build/native-transport');
mkdirSync(out, { recursive: true });
execFileSync('cc', ['-std=c11', '-O2', '-fPIC', '-shared', '-Wall', '-Wextra', '-Werror', '-DNAPI_VERSION=8', '-DNODE_GYP_MODULE_NAME=descriptor_guard', '-Wl,-z,relro,-z,now', '-I', include, resolve(here, 'native/descriptor_guard.c'), '-o', resolve(out, 'descriptor_guard.node')], { stdio: 'inherit' });
process.stdout.write(`Built ${resolve(out, 'descriptor_guard.node')} with native Linux descriptor checks. Qualification remains native-unqualified.\n`);
