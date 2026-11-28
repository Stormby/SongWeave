const F=(()=>{
  const ppq=480,parts=['Piano','Tenor','Brass','Pad','Drone','Mallets','Bass','Drums'],channels=[1,2,3,4,5,6,7,10];
  const themes={
    'Badalamenti · Fire Walk With Me':{tempo:56,pace:2,scale:[0,2,3,5,7,8,10],harmony:[[0,5,3,4],[0,3,1,4],[0,2,5,4]],intervals:[0,-1,-1,2,3,-2],rhythm:[.35,1.65,2.85],phrase:4,entry:1,colour:'noir',form:[0,.12,.30,.56,.71,.9],cue:'A horn lament over soft brush time, piano shells and a patient acoustic bass.'},
    'Badalamenti · Mystery Score':{tempo:44,pace:4,scale:[0,1,3,5,7,8,10],harmony:[[0,0,1,0],[0,5,0,1],[0,1,3,0]],intervals:[0,1,-1,0,-2,3],rhythm:[.6,2.7],phrase:5,entry:2,colour:'mystery',form:[0,.17,.31,.58,.76,.9],cue:'Low strings and a suspended drone carry the scene. The piano and horn emerge in the gaps.'},
    'Dale Cooper Quartet':{tempo:48,pace:3,scale:[0,2,3,5,6,8,10],harmony:[[0,1,0,3],[0,3,5,1],[0,4,1,0]],intervals:[-3,0,2,-1,4,-2],rhythm:[.8,1.9,3.35],phrase:5,entry:1,colour:'quartet',form:[0,.09,.32,.48,.67,.91],cue:'Isolated reeds and mallet fragments surface from an uneven, shifting electronic backdrop.'},
    'Bohren & der Club of Gore':{tempo:40,pace:4,scale:[0,2,3,5,7,9,10],harmony:[[0,0,3,5],[0,5,3,0],[0,3,0,4]],intervals:[0,-1,0,1,-2,2],rhythm:[.25,2.6],phrase:4,entry:2,colour:'doom',form:[0,.18,.34,.53,.67,.90],cue:'A deliberately recurring bass figure, long tenor tones and widely separated kit strokes.'},
    'Johnny Jewel':{tempo:64,pace:2,scale:[0,2,3,5,7,8,10],harmony:[[0,5,2,6],[0,3,5,2],[0,6,5,3]],intervals:[0,2,1,-2,0,-1],rhythm:[.55,2,3.5],phrase:4,entry:1,colour:'neon',form:[0,.10,.29,.51,.72,.86],cue:'A repeated synth-bass pulse and slow pad changes frame a winding, delayed horn melody.'}
  };
  const defaults=()=>({version:2,theme:Object.keys(themes)[0],minutes:3,seed:1,melody:2,enabled:[true,true,true,false,false,true,true,true],kit:'Brushes Delight',brass:'Muted trumpet',sweep:-1});
  const seedOK=n=>Number.isInteger(n)&&n>=0&&n<=0xffffffff;
  const valid=p=>(p?.version===1||p?.version===2)&&Object.hasOwn(themes,p.theme)&&Number.isInteger(p.minutes)&&p.minutes>=1&&p.minutes<=10&&seedOK(p.seed)&&seedOK(p.melody)&&Array.isArray(p.enabled)&&p.enabled.length===8&&p.enabled.every(v=>typeof v==='boolean')&&p.enabled.some(Boolean)&&['Brushes Delight','Tight Ambient'].includes(p.kit)&&['Muted trumpet','VALVES ensemble'].includes(p.brass)&&Number.isInteger(p.sweep)&&p.sweep>=-1&&p.sweep<=127;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
  const pick=(a,r)=>a[Math.floor(r()*a.length)];
  function compose(p){
    if(!valid(p))throw Error('Choose a Dark Jazz project.');
    const style=themes[p.theme],colour=style.colour,r=rng(p.seed),m=rng(p.melody);
    const bpm=style.tempo+pick([-4,0,4],r),bars=bpm*p.minutes/4,total=bars*1920;
    const tracks=parts.map(()=>[]),cc=parts.map(()=>[]),enabled=p.enabled;
    const sections=['Prelude','Statement','Variation','After hours','Return','Last chord'].map((name,i)=>({name,bar:Math.floor(bars*style.form[i])}));
    for(let i=1;i<6;i++)sections[i].bar=clamp(sections[i].bar,sections[i-1].bar+1,bars-6+i);
    const key=pick([0,2,3,5,7,9,10],r),ground=pick(style.harmony,r),bridge=pick(style.harmony.filter(a=>a!==ground),r);
    const pitch=(base,d)=>base+key+12*Math.floor(d/7)+style.scale[(d%7+7)%7];
    const fit=(n,lo,hi)=>{while(n<lo)n+=12;while(n>hi)n-=12;return n;};
    const add=(lane,beat,length,n,v,k=0)=>{
      if(!enabled[lane])return;
      const t=clamp(Math.round(beat*ppq),0,total-1),d=clamp(Math.round(length*ppq),1,total-t);
      tracks[lane].push({r:lane,t,d,n:Math.round(n),v:clamp(Math.round(v),1,117),k});
    };
    const ctl=(lane,beat,num,value)=>{if(enabled[lane])cc[lane].push({t:clamp(Math.round(beat*ppq),0,total),cc:num,v:clamp(Math.round(value),0,127)});};
    function makeCell(){let degree=pick([0,2,4],m);return Array.from({length:7+Math.floor(m()*4)},()=>{
      degree+=pick(style.intervals,m);if(degree< -3)degree=-6-degree;if(degree>8)degree=16-degree;
      return {degree,delay:(m()-.45)*.18,accent:m()*10,gate:.66+m()*.31};
    });}
    const motif=makeCell(),reply=makeCell(),offset=pick([0,1,2],m),shape=pick([0,1,2],m);
    // A phrase is chosen once per take. Its attack rhythm and interval contour
    // are kept together across repetitions, including the return from the bridge.
    const gestures={
      noir:{shapes:[[0,2,1,0],[0,1,3,2],[0,0,2,1]],grids:[[.36,1.05,1.64,2.52],[.18,1.54,2.08,2.65]]},
      mystery:{shapes:[[0,1,0,-1],[0,0,-1,0],[0,2,1,0]],grids:[[.24,1.57,2.06,2.74],[.5,1.8,2.28,2.95]]},
      quartet:{shapes:[[0,3,2,0],[0,-1,2,1],[0,2,0,-1]],grids:[[.7,1.42,1.88,2.76],[.39,1.85,2.38,3.1]]},
      doom:{shapes:[[0,0,-1,-2],[0,1,0,-1],[0,-2,-1,0]],grids:[[.22,1.83,2.47,2.99],[.32,1.64,2.42,3.08]]},
      neon:{shapes:[[0,2,4,3],[0,1,3,2],[0,-1,1,0]],grids:[[.53,1.21,1.77,2.52],[.36,1.08,2.02,2.70]]}
    };
    const gesture=gestures[colour],contour=pick(gesture.shapes,m),grid=pick(gesture.grids,m);
    const sign=pick([1,1,-1],m),home=pick([0,2,4],m),pickup=m()*.19;
    const hook=grid.map((at,j)=>({at:at+pickup+(m()-.5)*.05,
      degree:home+sign*contour[j],accent:[2,0,8,3][j]+m()*3}));
    // Transpose the entire phrase by octaves, never fold individual intervals.
    let base=48;
    while(Math.min(...hook.map(n=>pitch(base,n.degree)))<49)base+=12;
    while(Math.max(...hook.map(n=>pitch(base,n.degree)))>72)base-=12;
    function nearestChord(degree,h){
      const choices=[h-7,h-5,h-3,h,h+2,h+4,h+7];
      return choices.reduce((best,n)=>Math.abs(n-degree)<Math.abs(best-degree)?n:best);
    }
    const lead=enabled[1]?1:enabled[2]&&p.brass==='Muted trumpet'?2:enabled[0]?0:enabled[5]?5:-1;
    let sec=0;
    for(let b=0;b<bars;b++){
      while(sec<5&&b>=sections[sec+1].bar)sec++;
      const local=b-sections[sec].bar,pos=b*4,last=b===bars-1;
      const h=last?0:(sec===2||sec===3?bridge:ground)[Math.floor(local/style.pace)%4];
      const root=fit(pitch(36,h),36,49),power=[.30,.55,.72,.33,.86,.40][sec];
      const accent=34+power*25,minorThird=fit(pitch(48,h+2),47,61);
      const seventh=fit(pitch(48,h+6),52,66),ninth=fit(pitch(60,h+8),62,77);
      const alone=enabled.filter(Boolean).length===1,laid=.04+.06*r();
      if(local%2===0||colour==='neon'||alone||last){
        add(0,pos+laid,colour==='doom'?2.8:1.7,minorThird,accent-11);
        add(0,pos+laid+.036,1.85,seventh,accent-14);
        if(sec===2||sec===4)add(0,pos+laid+.08,1.5,ninth,accent-12);
        ctl(0,pos+.13,64,100);ctl(0,pos+3.72,64,0);
      }
      const bassRhythm=colour==='neon'?[0,2]:colour==='doom'?[.04]:colour==='mystery'&&b%2?[2.6]:[0, ...(local%2?[2.75]:[])];
      bassRhythm.forEach((t,j)=>add(6,pos+t,colour==='doom'?3.65:colour==='neon'?1.55:2.35,j?fit(pitch(36,h+4),36,52):root,accent-3-j*6));
      if(!last&&sec===4&&local%4===3)add(6,pos+3.66,.24,root-1,accent-12);
      if(b%2===0||last){
        const length=Math.min(last?3.75:7.8,(bars-b)*4-.12);
        add(4,pos,length,colour==='mystery'?fit(pitch(36,0),36,48):root,accent-15);
        if(colour==='quartet'||colour==='mystery')add(4,pos+.4,length-.42,fit(pitch(48,h+4),48,61),accent-24);
      }
      [minorThird,seventh,...(sec===4?[ninth]:[])].forEach(n=>add(3,pos+.15,3.79,n,accent-18));
      if(p.brass==='VALVES ensemble'&&(alone||local%2===0||last)){
        // Simultaneous attacks keep chord tones in one VALVES voice-detection window.
        [root,minorThird,seventh,ninth].forEach(n=>add(2,pos+.18,3.55,n,accent-7));
      }
      if(local%3===1||last||alone){
        const strike=colour==='quartet'?pick([.45,1.8,3.1],r):2.57;
        add(5,pos+strike,1.16,fit(pitch(60,h+(local%2?4:8)),60,83),accent-5);
        if(colour==='neon'||sec===2)add(5,pos+3.63,.35,fit(pitch(60,h+2),60,80),accent-14);
      }
      const activeHorn=last||alone||((sec!==0||b>=style.entry)&&local%style.phrase!==style.phrase-1&&(colour!=='mystery'||local%3===0));
      if(p.version===2&&lead>=0){
        const phase=local%4,statement=phase===0||phase===2;
        const speak=last||(sec!==0||local>=style.entry||alone)&&(statement||phase===1);
        if(speak){
          const answer=!statement,fragment=sec===3;
          const notes=last?[{at:.28,degree:nearestChord(home,0),accent:0}]:
            answer?[{at:.42,degree:hook[2].degree,accent:2},
                    {at:1.85,degree:nearestChord(hook[3].degree,h),accent:-3}]:
            fragment?hook.slice(0,2):hook;
          const trumpetReply=colour==='noir'&&enabled[1]&&enabled[2]&&p.brass==='Muted trumpet'&&answer;
          for(const [j,event] of notes.entries()){
            let degree=event.degree;
            if(sec===2&&statement&&j>=2)degree=j===2?degree+1:nearestChord(degree,h);
            const raw=pitch(base,degree),n=clamp(raw,49,72);
            const next=notes[j+1],different=next&&degree!==next.degree;
            const length=next?next.at-event.at+(different?.032:-.065):Math.max(.3,(last?3.7:3.68)-event.at);
            const soloist=trumpetReply?2:lead;
            add(soloist,pos+event.at,length,soloist===1?n:fit(n+12,60,79),accent+8+event.accent);
          }
          if(enabled[2]&&lead!==2&&p.brass==='Muted trumpet'&&!trumpetReply&&(last||phase===2)){
            add(2,pos+.25,1.6,fit(pitch(60,h+4),56,77),accent-9);
          }
        }
      }else if(p.version===1&&activeHorn){
        const cell=sec===2||sec===3?reply:motif;
        const grid=last?[.15]:style.rhythm.filter((_,j)=>j===0||!(colour==='doom'&&local%2===0)&&!(shape===1&&j===2&&local%2===1));
        grid.forEach((at,j)=>{
          const c=cell[(local%style.phrase*2+j+offset)%cell.length];
          const t=clamp(at+c.delay,0,3.8),end=grid[j+1],connected=end!==undefined&&((local+j+shape)%3!==2);
          const next=cell[(local%style.phrase*2+j+1+offset)%cell.length];
          const dur=last?2.8:connected?end+next.delay-t+.045:(end??3.92)-t;
          const len=connected?dur:Math.max(.15,dur*c.gate);
          const d=j===0&&local%2===0?h+[0,2,4][Math.abs(c.degree)%3]:c.degree+(sec===4?2:0);
          const note=fit(pitch(48,last?0:d),49,72),when=pos+t;
          const trumpetStatement=colour==='noir'&&enabled[1]&&enabled[2]&&p.brass==='Muted trumpet'&&(sec===1||sec===4);
          const soloist=trumpetStatement?2:lead;
          if(soloist>=0)add(soloist,when,len,soloist===1?note:fit(note+12,60,79),accent+9+c.accent);
          if(trumpetStatement&&local%4===2&&j===0)add(1,when+.2,Math.min(len*.7,1.3),note,accent-8);
          if(enabled[2]&&p.brass==='Muted trumpet'&&soloist!==2&&(last||local%4===2&&j===0))add(2,when+.23,Math.max(.3,len*.73),fit(note+7,56,77),accent-3);
        });
      }
      if(!last||alone){
        const brush=p.kit==='Brushes Delight',dense=colour==='neon'||colour==='noir',thin=colour==='mystery'||colour==='doom';
        const hit=(t,n,v,k,l=.16)=>add(7,pos+t+.012*r(),l,n,v,k);
        if(!thin||b%2===0||alone)hit(0,36,accent-13,1);
        hit(thin?2.56:2.04,38,accent-(brush?13:7),2);
        if(dense&&local%2===1)hit(3.66,38,accent-28,2);
        if(!thin||local%2===0)hit(.05,51,accent-20,4,.65);
        if(dense&&sec!==0)hit(2.70,brush?44:51,accent-24,brush?3:4,.45);
        if(brush&&p.sweep>=0&&local%2===0)hit(1.0,p.sweep,accent-18,5,1.24);
      }
    }
    tracks.forEach(lane=>{
      lane.sort((a,b)=>a.t-b.t||a.n-b.n);const prior=new Map();
      for(const n of lane){const old=prior.get(n.n);if(old&&old.t+old.d>=n.t)old.d=Math.max(0,n.t-old.t-1);prior.set(n.n,n);}
      for(let i=lane.length-1;i>=0;i--)if(!lane[i].d)lane.splice(i,1);
    });
    // Shape one breath across connected tones; rearticulate after a rest.
    for(const lane of [1,2]){
      if(!enabled[lane]||lane===2&&p.brass==='VALVES ensemble')continue;
      const notes=tracks[lane];let i=0;
      while(i<notes.length){const first=notes[i];let end=first.t+first.d;i++;
        while(i<notes.length&&notes[i].t<=end+8){end=Math.max(end,notes[i].t+notes[i].d);i++;}
        const beats=(end-first.t)/ppq;
        for(let step=0;step<=12;step++){const x=step/12;ctl(lane,first.t/ppq+x*beats,1,32+first.v*.22+Math.sin(Math.PI*x)*30-x*13);}
      }
    }
    for(const lane of [3,4,...(p.brass==='VALVES ensemble'?[2]:[])])if(enabled[lane]){
      for(let beat=0;beat<bars*4;beat+=.5)ctl(lane,beat,1,36+13*Math.sin(beat/(lane+4))+11*Math.sin(beat/27+lane));
    }
    if(enabled[0])ctl(0,bars*4,64,0);
    return {tracks,cc,sections,bars,total,bpm,key,beats:4,barTicks:1920,enabled:p.enabled.slice()};
  }
  function midi(song,lane=-1,routing=false){
    const str=s=>Array.from(new TextEncoder().encode(s)),big=n=>[n>>>24,n>>>16&255,n>>>8&255,n&255];
    const vlq=x=>{const a=[x&127];while(x=Math.floor(x/128))a.unshift(128|x&127);return a;};
    const meta=(type,s)=>[255,type,...vlq(str(s).length),...str(s)];
    const chunk=events=>{let t=0;const body=[];
      events.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);for(const [at,,msg] of events){body.push(...vlq(at-t),...msg);t=at;}
      body.push(...vlq(song.total-t),255,47,0);return [...str('MTrk'),...big(body.length),...body];};
    const us=Math.round(60000000/song.bpm),info=[[0,-4,[255,81,3,us>>16,us>>8&255,us&255]],[0,-3,[255,88,4,song.beats,2,24,8]]];
    song.sections.forEach(s=>info.push([s.bar*song.barTicks,-2,meta(6,s.name)]));
    const chunks=lane<0?[chunk(info)]:[];
    parts.forEach((name,i)=>{if(lane>=0&&lane!==i||!routing&&!song.enabled[i])return;
      const channel=channels[i]-1;
      const e=lane<0?[]:info.slice();e.push([0,-5,meta(3,name)]);
      song.cc[i].forEach(c=>e.push([c.t,1,[176+channel,c.cc,c.v]]));
      song.tracks[i].forEach(n=>e.push([n.t,2,[144+channel,n.n,n.v]],[n.t+n.d,0,[128+channel,n.n,0]]));
      chunks.push(chunk(e));});
    return new Uint8Array([...str('MThd'),0,0,0,6,0,lane<0?1:0,0,chunks.length,1,224,...chunks.flat()]);
  }
  return {parts,themes,channels,defaults,valid,compose,midi,ppq};
})();
if(typeof module!=='undefined')module.exports=F;
