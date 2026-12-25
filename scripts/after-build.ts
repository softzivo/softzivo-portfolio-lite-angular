/** Tidies `dist` for a plain web host. */
import { cpSync, rmSync } from 'node:fs';

// Most hosts show this file for an unknown address.
cpSync('dist/404/index.html', 'dist/404.html');

// These are only useful with an Angular server.
rmSync('dist/index.csr.html');
rmSync('dist/prerendered-routes.json');
