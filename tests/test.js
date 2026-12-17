'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{verify,parseFormula,evaluate}=require('../engine');
const tests=[
['equation','2H2 + O2 -> 2H2O','pass'],['equation','H2 + O2 -> H2O','error'],['equation','Ca(OH)2 -> CaO + H2O','pass'],['equation','Fe2(SO4)3 -> Fe2O3 + 3SO3','pass'],['equation','Xx -> Xx','review'],['equation','H2 + -> H2O','review'],['equation','Na+ + Cl- -> NaCl','review'],['equation','H2O -> H2O)','review'],['ph','0.001, 3','pass'],['ph','0.001, 4','error'],['ph','0,3','review'],['ph','-0.1, 1','review'],['ph','1e-7, 7','pass'],['molarity','0.5, 2, 0.25','pass'],['molarity','0.5,2,1','error'],['molarity','0.5,0,0.1','review'],['molarity','0.5,2,NaN','review'],['gibbs','-10,300,20,-16','pass'],['gibbs','-10,300,20,-4','error'],['gibbs','-10,0,20,-10','review']];
for(const [m,i,s]of tests)assert.equal(verify(m,i).status,s,`${m} ${i}`);
assert.deepEqual(parseFormula('Ca(OH)2'),{Ca:1,O:2,H:2});
const data=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/cases.json')));assert.equal(data.length,48);assert.equal(new Set(data.map(x=>x.id)).size,48);const report=evaluate(data);assert.equal(report.summary.total,48);assert.equal(report.summary.errors,15);assert.equal(report.summary.passes,33);assert.equal(report.summary.reviews,0);
for(const c of data)assert.equal(report.results.find(r=>r.id===c.id).result.status==='error',c.injected_error,c.id);
console.log('25 test assertions/groups passed; dataset cases: 48, injected errors: 15.');
