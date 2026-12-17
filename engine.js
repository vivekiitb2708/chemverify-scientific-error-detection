/* ChemVerify: dependency-free deterministic chemistry verifier. */
(function(root){
'use strict';
const periodic=new Set('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' '));
function parseFormula(formula){
 const s=String(formula).trim();if(!s||s.length>120||/[·.\[\]{}^+-]/.test(s))throw Error('Unsupported formula: use neutral compounds with parentheses (no charges, hydrates or phase labels).');
 let i=0;
 function seq(depth){if(depth>8)throw Error('Formula nesting limit exceeded');const out={};let had=false;
 while(i<s.length&&s[i]!==')'){
 let part={};if(s[i]==='('){i++;part=seq(depth+1);if(s[i]!==')')throw Error('Unclosed parenthesis');i++}else{const t=/^[A-Z][a-z]?/.exec(s.slice(i));if(!t)throw Error('Unrecognized chemical formula near '+s.slice(i));if(!periodic.has(t[0]))throw Error('Unknown chemical element: '+t[0]);part[t[0]]=1;i+=t[0].length}
 const match=/^\d+/.exec(s.slice(i));let multiplier=1;if(match){multiplier=Number(match[0]);i+=match[0].length;if(multiplier<1||!Number.isSafeInteger(multiplier)||multiplier>100000)throw Error('Invalid stoichiometric subscript')}
 for(const [k,v]of Object.entries(part)){out[k]=(out[k]||0)+v*multiplier;if(!Number.isSafeInteger(out[k]))throw Error('Atom count exceeded')}
 had=true;
 }if(!had)throw Error('Empty parentheses or formula');return out}
 const result=seq(0);if(i!==s.length)throw Error('Unexpected closing parenthesis');return result;
}
function parseSide(side){const counts={};let terms=String(side).split('+');if(!terms.length||terms.length>30||terms.some(x=>!x.trim()))throw Error('Use a list of neutral compounds separated by +');for(const t of terms){const m=/^\s*(\d+)?\s*([A-Z(][A-Za-z0-9()]*)\s*$/.exec(t);if(!m)throw Error('Unsupported reaction term: '+t.trim());let coefficient=m[1]?Number(m[1]):1;if(!Number.isSafeInteger(coefficient)||coefficient<1||coefficient>100000)throw Error('Invalid coefficient');for(const [k,v]of Object.entries(parseFormula(m[2]))){counts[k]=(counts[k]||0)+coefficient*v;if(!Number.isSafeInteger(counts[k]))throw Error('Atom count exceeded')}}return counts}
function numbers(input,n){const parts=String(input).split(',');if(parts.length!==n)throw Error(`Expected ${n} comma-separated numbers`);return parts.map(x=>{const t=x.trim();if(!t||!/^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(t))throw Error('Use finite numeric values only');const v=Number(t);if(!Number.isFinite(v))throw Error('Numbers must be finite');return v})}
function verify(mode,input){try{
 if(mode==='equation'){const parts=String(input).split(/->|→/);if(parts.length!==2)throw Error('Enter exactly one reaction arrow, -> or →');const left=parseSide(parts[0]),right=parseSide(parts[1]);const elements=[...new Set([...Object.keys(left),...Object.keys(right)])].sort();const rows=elements.map(element=>({element,reactants:left[element]||0,products:right[element]||0,match:(left[element]||0)===(right[element]||0)}));let good=rows.every(r=>r.match);return{status:good?'pass':'error',label:good?'Atom conservation confirmed':'Unbalanced chemical equation',detail:good?'All tracked element counts match. This does not establish reaction feasibility or correct products.':'Atom conservation is violated for: '+rows.filter(r=>!r.match).map(r=>r.element).join(', ')+'.',rows,formula:'Compare atom counts across reactants and products.',expected:null,claimed:null,mode}}
 let v,expected,claimed,formula,unit,notes='';if(mode==='ph'){v=numbers(input,2);if(v[0]<=0)throw Error('Hydrogen ion activity must be positive');expected=-Math.log10(v[0]);claimed=v[1];formula='pH = −log₁₀ a(H⁺)';unit='pH';notes='Uses dimensionless ion activity, not an arbitrary concentration approximation.'}else if(mode==='molarity'){v=numbers(input,3);if(v[0]<0||v[1]<=0)throw Error('Moles must be nonnegative and volume must be positive');expected=v[0]/v[1];claimed=v[2];formula='c = n / V';unit='mol/L';notes='Volume is litres of solution.'}else if(mode==='gibbs'){v=numbers(input,4);if(v[1]<=0)throw Error('Temperature must be positive kelvin');expected=v[0]-v[1]*v[2]/1000;claimed=v[3];formula='ΔG = ΔH − TΔS';unit='kJ/mol';notes='Assumes consistent reference conditions and entropy in J/(mol·K).'}else throw Error('Unknown verification mode');
 const tolerance=Math.max(.005,Math.abs(expected)*.001),passed=Math.abs(claimed-expected)<=tolerance;
 return{status:passed?'pass':'error',label:passed?'Numerical check passed':'Numerical inconsistency detected',detail:`Calculated ${fmt(expected)} ${unit}; supplied ${fmt(claimed)} ${unit}. Allowed absolute deviation ${fmt(tolerance)}. ${notes}`,formula,expected,claimed,tolerance,unit,mode};
 }catch(e){return{status:'review',label:'Needs expert review',detail:e.message,mode}}}
function fmt(n){return Number(n).toLocaleString('en-US',{maximumSignificantDigits:8})}
function evaluate(cases){let results=cases.map(c=>({...c,result:verify(c.mode,c.input)}));let errors=results.filter(r=>r.result.status==='error').length,passes=results.filter(r=>r.result.status==='pass').length,reviews=results.filter(r=>r.result.status==='review').length;return{results,summary:{total:results.length,errors,passes,reviews}}}
const api={verify,parseFormula,parseSide,evaluate};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ChemVerify=api;
})(globalThis);
