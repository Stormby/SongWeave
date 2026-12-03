const fs=require('node:fs'), vm=require('node:vm'),assert=require('node:assert/strict');
const read=name=>fs.readFileSync(require('node:path').join(__dirname,'../web',name),'utf8');
class E{
 constructor(){this.children=[];this.style={};this.width=960;this.height=180;}append(...v){this.children.push(...v);}add(v){this.append(v);}
 replaceChildren(...v){this.children=v;}setAttribute(k,v){this[k]=v;}getContext(){return {fillRect(){},fillText(){}};}
}
const ids={},handlers={},msgs=[];for(const m of read('template.html').matchAll(/id="(\w+)"/g))ids[m[1]]=new E();
const rt={window:{__JUCE__:{backend:{addEventListener:(n,fn)=>handlers[n]=fn,emitEvent:(_,m)=>{msgs.push(m);if(m.type==='ready')handlers.swInit({epoch:0});}}}},
 document:{getElementById:k=>ids[k],createElement:()=>new E()},Option:class{constructor(name,value){this.name=name;this.value=value;}},
 TextEncoder,btoa,crypto:require('node:crypto').webcrypto};
vm.createContext(rt);vm.runInContext(read('engine.js'),rt);vm.runInContext(read('app.js'),rt);

assert.equal(ids.lanes.children.length,8);
const state=()=>JSON.parse(msgs.filter(m=>m.type==='state').at(-1).json);
ids.theme.value='Badalamenti · Mystery Score';ids.theme.onchange();assert.equal(state().project.enabled[4],true);
const box=ids.lanes.children[1].children[0];box.checked=true;box.onchange();assert.equal(state().project.enabled[1],true);
ids.theme.value='Johnny Jewel';ids.theme.onchange();assert.equal(state().project.enabled[0],true);
ids.minutes.value='10';ids.minutes.onchange();ids.route.value='virtual';ids.route.onchange();
const before=state().project;ids.mel.onclick();const draft=msgs.filter(m=>m.type==='play').at(-1);
assert(draft.previewMidi&&draft.events.length);assert.deepEqual(state().project,before);
ids.apply.onclick();assert.equal(state().project.seed,before.seed);assert.notEqual(state().project.melody,before.melody);
ids.undo.onclick();assert.deepEqual(state().project,before);ids.export.onclick();
assert(Buffer.from(msgs.at(-1).data,'base64').readUInt16BE(10)===1+before.enabled.filter(Boolean).length);
ids.save.onclick();const saved=Buffer.from(msgs.at(-1).data,'base64').toString();
handlers.swFile({data:saved});assert.deepEqual(state().project,JSON.parse(saved).project);
console.log('Ensemble selection, external draft, undo, selective export and project restore passed.');
ids.silence.onclick();assert.equal(msgs.at(-1).type,'panic');
const legacy={...state(),project:{...state().project,version:1}};handlers.swFile({data:JSON.stringify(legacy)});
assert.equal(state().project.version,1);ids.mel.onclick();ids.apply.onclick();assert.equal(state().project.version,3);
ids.phraseBeats.value='24';ids.phraseBeats.onchange();assert.equal(state().project.phraseBeats,24);
ids.mel.onclick();assert.equal(msgs.filter(m=>m.type==='play').at(-1).length,24*480);
