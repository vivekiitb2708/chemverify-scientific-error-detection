'use strict';
const fs=require('node:fs'),path=require('node:path');
const {evaluate}=require('../engine');
const cases=JSON.parse(fs.readFileSync(path.resolve(__dirname,'../data/cases.json'),'utf8'));
const {summary,results}=evaluate(cases);
process.stdout.write(JSON.stringify({project:'ChemVerify',source:'synthetic disclosed examples; NOT model evaluation',summary,results},null,2)+'\n');
