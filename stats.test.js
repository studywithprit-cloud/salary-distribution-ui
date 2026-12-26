const test = require("node:test");
const assert = require("node:assert/strict");
const summarize = require("./stats");
test("even median and exact boundaries",()=>{
  assert.deepEqual(summarize("75000, 0, 25000, 50000"),{count:4,mean:37500,median:37500,bands:[1,1,1,1]});
});
test("odd median and invalid entries",()=>{
  assert.equal(summarize("90 20 10").median,20);
  for(const bad of ["","-1","1,,2","NaN","1.333","1 ".repeat(501)]) assert.throws(()=>summarize(bad));
});
