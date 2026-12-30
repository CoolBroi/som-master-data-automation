// Run with node tests/billing.cjs. No SAP data or external dependencies required.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const html = fs.readFileSync(path.join(__dirname, '../studio/index.html'), 'utf8');
const script = html.split('<script>')[1].split('</script>')[0];
// Skip the final browser startup and expose the data-processing functions.
const {spreadsheet, assemble, allocate} = new Function(
  script.slice(0, script.lastIndexOf('restart();render()')) + '\nreturn {spreadsheet,assemble,allocate}'
)();
const row = (doc, item, desc, cat, cancellation='', sold='00123') =>
  [doc,item,desc,'P1','A1',sold,'2026-02-01','G',cat,'TEST',cancellation,'EUR','10'];
const columns = ['Bill. Doc.','Item','Item Description','Project definition','Plnt','Sold-to',
  'Billing Date','Doc.Cat.','Doc.Cat.','BillT','CancBillDc','Crcy','DChl'];
const source = [
  row('100',1,'Product A','M'), row('100',1,'Product A','M'),
  row('101',1,'Cancelled product','M'), row('102',1,'Reversal','N','101'),
  row('103',1,'Credit','O'), row('104',1,'Different customer','M','','456'),
  row('105',1,'Product B','M')
];
function items(rows) {
  return spreadsheet({sheets:[{name:'Billing', rows:rows.map((v,i)=>({v,num:i+1}))}]},3)
}
const parsed=items([columns,...source]);
const generate=(p=parsed,h=[],projects=[])=>assemble([,,h,p,[],[],projects],'123','Example');
const basic=generate();
assert.deepEqual(basic.master.map(x=>x.v[4]),['Product A','Product B']);
assert.equal(basic.skips.length,5);
assert.equal(basic.master[0].v[27],'EUR');
assert.equal(basic.master[0].v[20],'10');
assert.equal(basic.master[0].v[25],'');
assert.equal(basic.master[0].header,'');
assert.ok(basic.master[0].issue.includes('Missing CSOW'));
const reorder = r => [...r.slice(0,7),r[8],r[9],r[7],...r.slice(10)];
assert.deepEqual(items([columns,...source].map(reorder)),parsed);
const ambiguous=columns.map(x=>x==='BillT'?'Unknown':x);
assert.throws(()=>generate(items([ambiguous,...source])),/billing Doc.Cat/);
const h={bp:'123',doc:'100',cat:'M',csow:'S1',date:'2026-02-01',hasFlag:true,ref:'Header!2'};
const partial=generate(parsed,[h]);
assert.equal(partial.master.length,2);
assert.equal(partial.master[0].v[25],'S1');
assert.equal(partial.master[0].header,'Header!2');
assert.equal(partial.master[1].v[25],'');
assert.ok(partial.master[1].issue.includes('VBRK header missing'));
assert.equal(generate(parsed,[{...h,can:'X'}]).master.length,1);
assert.equal(generate(parsed,[{...h,bp:'999'}]).master.length,1);
assert.equal(generate(parsed,[],[{proj:'P1',sow:'S2'}]).master[0].v[25],'S2');
assert.equal(generate(parsed,[h],[{proj:'P1',sow:'S2'}]).master[0].v[25],'');
assert.equal(generate([{...parsed[0],bp:'',cat:''}],[h]).master.length,1);
assert.throws(()=>generate([{...parsed[0],bp:''}]),/Sold-to/);
const tier=[{bill:'X',level:1,label:'A',plant:'X'},{bill:'X',level:3,label:'B',plant:'Y'}];
assert.equal(allocate(tier,'X','').wbs,'B');
tier.push({bill:'X',level:3,label:'C',plant:'X'});
assert.equal(allocate(tier,'X','').wbs,'C');
assert.equal(allocate(tier,'Z','').wbs,undefined);
console.log('Billing, customer separation, CSOW and WBS tests passed.');
