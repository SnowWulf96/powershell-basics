import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import * as curriculum from '../curriculum.js';

const {lessons,reference=[],adversarialCases=[]}=curriculum;
const payload=lessons.map(lesson=>({id:lesson.id,example:lesson.example,solution:lesson.exercise.solution,starter:lesson.exercise.starter,tests:lesson.exercise.tests,expectedOutput:lesson.exercise.expectedOutput}));
for(const item of adversarialCases) payload.push({...payload.find(lesson=>lesson.id===item.lesson),id:`adversarial:${item.name}`,counterexample:item.code,modes:['counterexample']});
for(const item of reference) payload.push({id:`reference:${item.lesson}`,example:item.code,modes:['example']});
const result=spawnSync(process.env.PWSH || 'pwsh',['-NoLogo','-NoProfile','-NonInteractive','-File',fileURLToPath(new URL('./check-powershell.ps1',import.meta.url))],{input:JSON.stringify(payload),encoding:'utf8',maxBuffer:4*1024*1024,timeout:120_000});
if(result.error) throw result.error;
process.stdout.write(result.stdout||'');
process.stderr.write(result.stderr||'');
process.exitCode=result.status || 0;
