import test from 'node:test';import assert from 'node:assert/strict';import {evaluate} from '../scripts/evaluate_search.mjs';
test('rejects invalid labels and separates abstention',()=>{
 const r=evaluate([{query:'layup',relevant:['layup']},{query:'failed rotations',relevant:[]}]);assert.equal(r.hit_at_3,1);assert.equal(r.abstention,1);assert.throws(()=>evaluate([]));assert.throws(()=>evaluate([{query:'layup',relevant:['invented']} ]));
});
