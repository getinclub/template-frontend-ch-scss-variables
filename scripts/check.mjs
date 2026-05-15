import fs from 'fs';
import { execSync } from 'child_process';
execSync('npm run build', { stdio: 'inherit' });
const css = fs.readFileSync('dist/styles.css','utf8');
if (!css.includes('336699') && !css.includes('color')) { process.exit(1); }
const scss = fs.readFileSync('src/styles.scss','utf8');
if (!scss.includes('$')) { console.error('use variables'); process.exit(1); }
console.log('ok');
