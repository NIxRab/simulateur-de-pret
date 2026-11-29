'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {calculerPret} = require('../calcul.js');
test('taux nul', () => {
  const p = calculerPret(1200,1,0);
  assert.equal(p.mensualite,10000);
  assert.equal(p.interets,0);
  assert.equal(p.total,120000);
  assert.equal(p.lignes.length,12);
});
test('prêt à taux fixe : cohérence de chaque échéance et du total', () => {
  const p = calculerPret(8000,1,8.5);
  assert.equal(p.mensualite, 69776);
  assert.equal(p.lignes.length,12);
  assert.equal(p.lignes.at(-1).restant,0);
  assert.equal(p.lignes.reduce((s,l)=>s+l.amorti,0),800000);
  assert.equal(p.lignes.reduce((s,l)=>s+l.mensualite,0),p.total);
  assert.equal(p.lignes.reduce((s,l)=>s+l.interet,0),p.interets);
  for(const l of p.lignes) assert.equal(l.mensualite,l.amorti+l.interet);
});
test('arrondis et cas limites', () => {
  for(const args of [[1000,3,0],[1,50,0],[100000000,50,100],[1000,1,0.000001]]) {
    const p=calculerPret(...args);
    assert.equal(p.lignes.at(-1).restant,0);
    assert.equal(p.lignes.reduce((s,l)=>s+l.amorti,0),Math.round(args[0]*100));
    assert.equal(p.lignes.reduce((s,l)=>s+l.mensualite,0),p.total);
  }
});
test('entrées invalides', () => {
  for(const args of [[0,1,2],[1000,0,2],[1000,1.5,2],[1000,51,2],[1000,1,-1],[NaN,1,2],[1000,1,Infinity]]) assert.throws(()=>calculerPret(...args),RangeError);
});
