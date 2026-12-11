import {test} from 'node:test';import assert from 'node:assert/strict';import * as c from '../dist/core.js';
test('detects reference and bass sine tones; rejects silence',()=>{for(const f of [55,110,440]){const x=Array.from({length:2048},(_,i)=>.5*Math.sin(2*Math.PI*f*i/12000));assert.ok(Math.abs(c.estimatePitch(x,12000)-f)/f<.025)}assert.equal(c.estimatePitch(Array(2048).fill(0),12000),null);assert.ok(Math.abs(c.pitchInfo(440).cents)<1e-8)});

test('pitch estimation sees the periodic part of a DC-biased signal',()=>{
 const samples=Float32Array.from({length:2048},(_,i)=>.6+.3*Math.sin(2*Math.PI*110*i/12000));
 assert.ok(Math.abs(c.estimatePitch(samples,12000)-110)<1);
 assert.equal(c.estimatePitch(new Float32Array(2048).fill(.6),12000),null);
});

test('selected string and custom tuning use whole MIDI notes',()=>{
 assert.equal(c.pitchInfo(440,440,57).cents,1200);
 assert.deepEqual(c.parseTuning('40, 45, 50'),[40,45,50]);
 assert.throws(()=>c.parseTuning('40,45.2'));
 assert.throws(()=>c.pitchInfo(440,Infinity));
});
