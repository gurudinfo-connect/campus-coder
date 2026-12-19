import { build } from 'esbuild';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
await mkdir(new URL('../src/generated/',import.meta.url),{recursive:true});
await build({absWorkingDir:root,stdin:{contents:`import * as React from 'react'; import * as ReactDOM from 'react-dom'; import {createRoot} from 'react-dom/client'; import * as ReactRouterDOM from 'react-router-dom'; Object.assign(globalThis,{React,ReactDOM,ReactRouterDOM,createRoot});`,resolveDir:root,sourcefile:'preview-runtime.js'},bundle:true,format:'iife',platform:'browser',target:'es2020',define:{'process.env.NODE_ENV':'"production"'},minify:true,outfile:'src/generated/react-preview-runtime.js'});
