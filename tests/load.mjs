// محمّل بسيط لملفات TS في التستات: esbuild بيحوّلها لـCJS وبعدين بننفّذها.
import fs from 'node:fs';
import path from 'node:path';
import esbuild from 'esbuild';

const root = path.resolve(import.meta.dirname, '..');

export function loadTs(rel, stubs = {}) {
    const file = path.join(root, rel);
    const { code } = esbuild.transformSync(fs.readFileSync(file, 'utf8'), { loader: 'ts', format: 'cjs', target: 'node18' });
    const mod = { exports: {} };
    const req = (id) => {
        if (stubs[id] !== undefined) return stubs[id];
        throw new Error(`import غير متوقع: ${id} في ${rel}`);
    };
    new Function('exports', 'module', 'require', code)(mod.exports, mod, req);
    return mod.exports;
}
