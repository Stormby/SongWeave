const assert=require('node:assert/strict'),F=require('../web/engine'),{createHash}=require('node:crypto');
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
function parse(bytes){
  const b=Buffer.from(bytes),out=[];let pos=14;
  assert.equal(b.toString('ascii',0,4),'MThd');assert.equal(b.readUInt16BE(12),480);
  function vlq(){let n=0,v;do{v=b[pos++];n=n*128+(v&127);}while(v&128);return n;}
  while(pos<b.length){
    assert.equal(b.toString('ascii',pos,pos+4),'MTrk');const end=pos+8+b.readUInt32BE(pos+4);pos+=8;
    const events=[];let t=0;while(pos<end){
      t+=vlq();const status=b[pos++];
      if(status===255){const type=b[pos++],n=vlq(),v=b.subarray(pos,pos+n);pos+=n;events.push([t,255,type,...v]);}
      else events.push([t,status,b[pos++],b[pos++]]);
    }assert.equal(pos,end);out.push(events);
  }assert.equal(out.length,b.readUInt16BE(10));return out;
}

for(const theme of Object.keys(F.themes)){
 for(const minutes of [1,10])for(const kit of ['Brushes Delight','Tight Ambient'])for(const brass of ['Muted trumpet','VALVES ensemble']){
  const p={...F.defaults(),enabled:F.parts.map(()=>true),theme,minutes,kit,brass,sweep:79};
  const s=F.compose(p),full=parse(F.midi(s));assert.equal(full.length,9);assert.equal(s.total/s.bpm/F.ppq,minutes);
  assert(s.sections.every((x,i)=>i===0||x.bar>s.sections[i-1].bar));
  for(let r=0;r<8;r++){
    assert(s.tracks[r].length);const ends=new Map();
    for(const n of s.tracks[r]){assert(n.t>=0&&n.t+n.d<=s.total&&n.d>0&&n.t>=(ends.get(n.n)||0));ends.set(n.n,n.t+n.d);}
    const stream=full[r+1].filter(x=>x[1]!==255);assert(stream.every(x=>(x[1]&15)===F.channels[r]-1));
    assert.deepEqual(parse(F.midi(s,r))[0].filter(x=>x[1]!==255),stream);assert.deepEqual(full[r+1].at(-1),[s.total,255,47]);
  }
  assert(s.tracks[1].every(n=>n.n>=49&&n.n<=72));assert(s.cc[1].some(c=>c.cc===1));assert(s.tracks[7].some(n=>n.n===79)===(kit==='Brushes Delight'));
  if(brass==='VALVES ensemble')assert.equal(s.tracks[2][0].t,s.tracks[2][1].t);
  const b=F.compose({...p,melody:7698231});assert.notEqual(hash(s.tracks[1]),hash(b.tracks[1]));assert.deepEqual(s.tracks.slice(3),b.tracks.slice(3));
 }
 for(let bits=1;bits<256;bits++){
  const p={...F.defaults(),minutes:1,theme,enabled:F.parts.map((_,i)=>Boolean(bits&(1<<i)))};
  const s=F.compose(p);s.tracks.forEach((n,i)=>assert.equal(Boolean(n.length),p.enabled[i],theme+' '+bits+' '+i));
  assert.equal(Buffer.from(F.midi(s)).readUInt16BE(10),1+p.enabled.filter(Boolean).length);
 }
}
assert(!F.valid({...F.defaults(),minutes:11}));console.log('All ensembles and presets, ten-minute arrangements, controllers, kit maps, duration and MIDI stems passed.');
for(const theme of Object.keys(F.themes)){
  const takes=new Set();
  for(let seed=1;seed<=64;seed++){
    const s=F.compose({...F.defaults(),minutes:4,theme,melody:(seed*2654435761)>>>0});
    function bar(index){const start=index*s.barTicks;return s.tracks[1].filter(n=>n.t>=start&&n.t<start+s.barTicks).map(n=>[n.t-start,n.n,n.d]);}
    const opening=bar(s.sections[1].bar);
    assert.equal(opening.length,4);assert(new Set(opening.map(n=>n[1])).size>1);
    assert.deepEqual(bar(s.sections[1].bar+2),opening);assert.deepEqual(bar(s.sections[4].bar),opening);
    assert.deepEqual(bar(s.sections[1].bar+3),[]);
    takes.add(hash(opening));
  }
  assert.equal(takes.size,64);
}
