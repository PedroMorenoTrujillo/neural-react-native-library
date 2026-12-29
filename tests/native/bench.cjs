// Run only on a fresh isolated fixture, after selecting the desired renderer.
// Usage: node tests/native/bench.cjs react|angular base|extended [firstScene]
const path = require('node:path'),
  fs = require('node:fs');
const [kind, part] = process.argv.slice(2),
  ng = kind === 'angular',
  base = part === 'base';
const app = path.resolve(__dirname, '../../.candidate'),
  main = ng ? 'main.ts' : 'index.jsx';
if (!['angular', 'react'].includes(kind) || !['base', 'extended'].includes(part))
  throw Error('Choose a renderer and fixture');
const manifest = JSON.parse(fs.readFileSync(path.join(app, 'package.json'), 'utf8'));
if (
  manifest.name !== 'neural-parity' ||
  manifest.main !== main ||
  fs.lstatSync(app).isSymbolicLink()
)
  throw Error('Expected isolated app');
const first = base ? 0 : Number(process.argv[4] ?? 10),
  last = base ? 9 : Math.max(...require('./cases.json').map((c) => c.scene));
if(!Number.isInteger(first)||(!base&&first<10)||first>last) throw Error('Invalid first scene');
const file = base ? main : ng ? 'extended.ts' : 'extended.jsx';
const source = fs
  .readFileSync(path.join(__dirname, ng ? 'angular' : '', file), 'utf8')
  .replace('START_SCENE', String(first));
const flag = base ? 'changed' : 'dark';
// Same JS schedule for both frameworks. No measurement bridges are installed in the libraries.
const helper = `
function runScenes(goto${ng ? ': (p:number)=>void' : ''},theme${ng ? ': (v:boolean)=>void' : ''},done${ng ? ': (s:string)=>void' : ''}) {
let page=${first},summary='',active=true;
function run(){
if(!active)return;
goto(page);
const times${ng ? ':number[]' : ''}=[];
let turn=0;
function toggle(){
if(!active)return;
requestAnimationFrame(()=>{
const start=performance.now();
theme(turn%2===0);
requestAnimationFrame(()=>requestAnimationFrame(()=>{
if(turn>=2)times.push(Math.round(10*(performance.now()-start))/10);
if(++turn<8)setTimeout(toggle,125);
else {
times.sort((a,b)=>a-b);
summary+=page+'='+((times[2]+times[3])/2).toFixed(1)+'/'+times[5]+',';
if(page++<${last})setTimeout(run,200);else done('Bench'+summary+'End');
}
}));
});
}
setTimeout(toggle,400);
}
setTimeout(run,1500);
return ()=>{active=false};
}
`;
const body = ng
  ? source.replace(
      'class ParityCase {',
      'class ParityCase {\n constructor(){runScenes(p=>this.page.set(p),v=>this.' +
        flag +
        '.set(v),s=>this.hit(s));}',
    )
  : "import {useEffect as useBenchmark} from 'react';\n" +
    source.replace(
      '  const color = ' + flag + ' ?',
      '  useBenchmark(()=>runScenes(setPage,set' +
        flag[0].toUpperCase() +
        flag.slice(1) +
        ',hit),[]);\n  const color = ' +
        flag +
        ' ?',
    );
if (!body.includes('runScenes(')) throw Error('Fixture hook not found');
fs.writeFileSync(path.join(app, main), body + '\n' + helper);
