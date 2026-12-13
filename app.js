(function (root) {
  'use strict';
  const DEPARTMENTS = Object.freeze([
    { name: 'Department of Vanished Socks & Keys', short: 'LOST PROPERTY', color: '#9b4338', icon: '◇', risk: ['MILDLY UNACCOUNTED FOR', 'DOMESTIC DISAPPEARANCE', 'REPEAT OFFENDER'], findings: [
      ['has applied for witness protection inside the laundry basket.', 'The basket declined to confirm or deny its involvement.', 'Count the remaining socks in a calm, accusatory voice.', 'ONE LONELY SOCK'],
      ['is running an unauthorised relocation scheme for small essentials.', 'A key was last seen looking purposeful near the sofa.', 'Check the obvious place only after checking every absurd place.', 'MAP OF THE SOFA'],
      ['has been quietly promoted to Head of Missing Things.', 'Three drawers were interviewed. All requested legal counsel.', 'Leave a polite note where the item should have been.', 'EMPTY DRAWER'],
      ['may have borrowed Tuesday and forgotten to return it.', 'The calendar offered no useful testimony.', 'Reconstruct the last five minutes without blaming yourself.', 'FIVE MINUTE GAP'],
      ['is believed to maintain a private tunnel behind the washing machine.', 'Lint was found at the scene and acted unusually composed.', 'Inspect the machine once. Do not negotiate with lint.', 'LINT SAMPLE'],
      ['has introduced a one-way policy for matching pairs.', 'The second glove refused to identify its colleague.', 'Label the surviving half as an independent citizen.', 'UNMATCHED PAIR'],
      ['is hiding in plain sight under a more official name.', 'The search party walked past it four times.', 'Announce a recess; return with fresh eyes and a biscuit.', 'SEARCH LOG'],
      ['appears to be collecting tiny disappearances for a future memoir.', 'The bedside table described a long and complicated history.', 'Keep a brief record. Avoid dramatic reenactments.', 'TABLE NOTE']
    ]},
    { name: 'Office of Unexplained Household Noises', short: 'ACOUSTIC AFFAIRS', color: '#345e78', icon: '◉', risk: ['AUDIBLY PECULIAR', 'LOW LEVEL RUMBLE', 'NIGHT SHIFT SUSPECTED'], findings: [
      ['has been practising a single dramatic creak for an empty room.', 'The floorboard performed again when nobody was watching.', 'Compliment the performance once; resume your evening.', 'CREAK TRANSCRIPT'],
      ['is sending morse code to the refrigerator.', 'The fridge replied with a hum of professional neutrality.', 'Record the hour, then ask a real person if it repeats.', 'HUM RECORD'],
      ['has convened a secret committee behind the wall.', 'Minutes of the meeting were unavailable.', 'Check ordinary causes first; refer persistent noises to a professional.', 'WALL MINUTES'],
      ['appears to applaud whenever the house settles.', 'A radiator denied being part of the audience.', 'Accept the applause. Tighten anything obviously loose.', 'APPLAUSE LOG'],
      ['has learned to whisper precisely when the kettle boils.', 'Steam obscured the witness statement.', 'Turn the kettle off and inspect it safely before further theories.', 'STEAM NOTE'],
      ['is auditioning for the role of Mysterious Upstairs Footstep.', 'No upstairs room could be located in the application.', 'Check doors and windows; leave the fiction at that.', 'AUDITION SLIP'],
      ['may be conducting a tiny orchestra of pipes.', 'The taps contributed one reluctant percussion note.', 'If plumbing sounds persist, contact a qualified plumber.', 'PIPE SCORE'],
      ['has filed an after-hours complaint in the language of clicks.', 'The clock offered a very precise alibi.', 'Note the pattern without inventing a culprit.', 'CLICK COUNT']
    ]},
    { name: 'Ministry of Petty Weather Grudges', short: 'ATMOSPHERIC COMPLAINTS', color: '#69734a', icon: '☼', risk: ['LOCALLY DRAMATIC', 'MINOR CLOUD ACTIVITY', 'UMBRELLA ADVISED'], findings: [
      ['has arranged for rain to begin exactly when the washing goes out.', 'The clouds claimed this was a scheduling coincidence.', 'Bring in the laundry. File a theatrical complaint to the sky.', 'WET PEG'],
      ['appears to hold a small personal grudge against your umbrella.', 'One gust arrived with suspicious comic timing.', 'Secure the umbrella and decline further debate.', 'BENT SPOKE'],
      ['has reserved the only sunny patch for someone else.', 'A nearby cat accepted the allocation without comment.', 'Move your chair two feet and declare victory.', 'SUN PATCH'],
      ['is using drizzle as a form of passive-aggressive punctuation.', 'The pavement supplied several damp commas.', 'Wear a coat. Interpret no further messages.', 'DAMP COMMA'],
      ['may be moving the wind whenever you fix your hair.', 'A mirror was unwilling to testify.', 'Adjust once and proceed with dignity.', 'WIND REPORT'],
      ['has filed a formal objection to outdoor plans.', 'The forecast was vague but unusually smug.', 'Keep an indoor backup and enjoy the absurdity.', 'PLAN B'],
      ['is saving its best sunset for the moment you step indoors.', 'The window confirmed only a brief orange flash.', 'Look out again; no appointment required.', 'ORANGE FLASH'],
      ['appears to be rationing blue sky by postcode.', 'Neighbouring clouds refused to discuss jurisdiction.', 'Take the clear minute when it comes.', 'SKY PERMIT']
    ]},
    { name: 'Archives of Suspiciously Convenient Timing', short: 'TIMING & COINCIDENCE', color: '#795783', icon: '✳', risk: ['ODDLY WELL TIMED', 'COINCIDENCE PENDING', 'NARRATIVELY CONVENIENT'], findings: [
      ['arrived one second after you stopped looking for it.', 'The clock insists this is a normal occurrence.', 'Accept the timing without awarding it a medal.', 'SECOND HAND'],
      ['may be arranging coincidences for a very small audience.', 'Two unrelated events exchanged meaningful glances.', 'Enjoy the coincidence; keep the explanation optional.', 'TWIN RECEIPT'],
      ['has been waiting for the sentence “what could go wrong?”', 'The room fell quiet in a manner the archive recognises.', 'Proceed normally. Retire that sentence for today.', 'LAST WORDS'],
      ['appears exactly when your hands are full.', 'A doorbell gave a brief, unapologetic statement.', 'Put things down safely before answering.', 'DOORBELL LOG'],
      ['has timed its entrance to the final sip of tea.', 'The mug requested privacy during questioning.', 'Make another cup if you want one.', 'EMPTY MUG'],
      ['is suspected of hiding behind the phrase “just in time”.', 'The bus departed as the witness reached the kerb.', 'Check the next service and avoid a courtroom speech.', 'BUS TIME'],
      ['has arranged a dramatic pause in an otherwise ordinary Tuesday.', 'Everyone noticed; nobody knew who booked it.', 'Allow the pause. Continue when ready.', 'PAUSE FORM'],
      ['turned up precisely when the story needed a twist.', 'The archive stamped the event “possibly excellent”.', 'Tell the story once. Let the listener decide.', 'PLOT NOTE']
    ]}
  ]);
  const PRESETS = Object.freeze([
    ['The left sock',0],['My spare keys',0],['The hallway umbrella',0],['Grandad’s glasses',0],['The last biscuit',0],['The office stapler',0],
    ['The kitchen radiator',1],['Miso the cat',1],['The upstairs floorboard',1],['The midnight fridge',1],
    ['The bus-stop puddle',2],['My garden chair',2],['The picnic forecast',2],['The stubborn umbrella',2],
    ['Jamie’s doorbell',3],['The 8:42 bus',3],['The tea mug',3],['The missing charger',3]
  ]);
  function cleanSubject(value) {
    if (typeof value !== 'string') throw new TypeError('Enter a subject.');
    const subject = value.normalize('NFC').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!subject || [...subject].length > 48) throw new TypeError('Use 1–48 characters for your suspicion.');
    return subject;
  }
  function hash(value) { let h=2166136261; for(const c of value){ h^=c.codePointAt(0); h=Math.imul(h,16777619); } return h>>>0; }
  function makeCase(subject, department, variant) {
    subject=cleanSubject(subject);
    if (!Number.isInteger(department)||department<0||department>=DEPARTMENTS.length) throw new TypeError('Invalid department.');
    if (variant===undefined) variant=hash(subject+'|'+department)%8;
    if (!Number.isInteger(variant)||variant<0||variant>=8) throw new TypeError('Invalid finding.');
    const d=DEPARTMENTS[department], f=d.findings[variant], n=hash(subject+'|'+department+'|'+variant);
    return Object.freeze({subject,department,variant,serial:`UMB-${String(n%1000000).padStart(6,'0')}`,name:d.name,short:d.short,color:d.color,icon:d.icon,risk:d.risk[n%3],title:`The matter of ${subject}`,finding:`${subject} ${f[0]}`,witness:f[1],protocol:f[2],exhibit:f[3]});
  }
  function randomCase(random=Math.random) {
    const a=Number(random()),b=Number(random()),c=Number(random());
    const pick=(v,max)=>Number.isFinite(v)?Math.min(max-1,Math.max(0,Math.floor(v*max))):0;
    const p=PRESETS[pick(a,PRESETS.length)]; return makeCase(p[0],p[1],pick(b+c/1000,8));
  }
  function b64encode(s){ const bytes=new TextEncoder().encode(s); let binary=''; bytes.forEach(b=>binary+=String.fromCharCode(b)); return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
  function b64decode(s){ const binary=atob(s.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-s.length%4)%4)); return new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(binary,c=>c.charCodeAt(0))); }
  function encodeCase(c){return '#case='+b64encode(JSON.stringify({v:1,s:c.subject,d:c.department,f:c.variant}));}
  function decodeCase(fragment){
    if(typeof fragment!=='string'||!/^#case=[A-Za-z0-9_-]{1,512}$/.test(fragment)) return null;
    try{const o=JSON.parse(b64decode(fragment.slice(6)));if(!o||Object.keys(o).sort().join(',')!=='d,f,s,v'||o.v!==1||cleanSubject(o.s)!==o.s)return null;return makeCase(o.s,o.d,o.f);}catch{return null;}
  }
  function shareText(c,url=''){return `${c.title}\n${c.finding}\n${c.serial} · ${c.risk}\nA fictional case from The Useful Myth Bureau${url?'\n'+url:''}`;}
  const api=Object.freeze({DEPARTMENTS,PRESETS,cleanSubject,makeCase,randomCase,encodeCase,decodeCase,shareText,renderPoster});
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  root.MythBureau=api;
  if(!root.document)return;
  const doc=root.document,$=id=>doc.getElementById(id);let current=null;
  const form=$('case-form'),status=$('status');
  function show(c,fromLink=false){
    current=c;doc.documentElement.style.setProperty('--accent',c.color);
    $('case-number').textContent=c.serial;$('department-name').textContent=c.name;$('department-icon').textContent=c.icon;
    $('case-title').textContent=c.title;$('risk').textContent=c.risk;$('finding-text').textContent=c.finding;
    $('witness').textContent=c.witness;$('protocol').textContent=c.protocol;$('exhibit').textContent=c.exhibit;
    $('case-file').hidden=false;$('empty-state').hidden=true;$('actions').hidden=false;$('own-case').hidden=!fromLink;
    root.location.hash=encodeCase(c);status.textContent='Case file stamped.';
    $('case-file').scrollIntoView({behavior:'smooth',block:'nearest'});
  }
  form.addEventListener('submit',e=>{e.preventDefault();try{show(makeCase($('subject').value,Number($('department').value)))}catch(err){status.textContent=err.message;}});
  $('surprise').addEventListener('click',()=>show(randomCase()));
  $('presets').addEventListener('click',e=>{const b=e.target.closest('button[data-preset]');if(!b)return;const p=PRESETS[Number(b.dataset.preset)];$('subject').value=p[0];$('department').value=p[1];show(makeCase(...p));});
  $('own-case').addEventListener('click',()=>{$('subject').focus();form.scrollIntoView({behavior:'smooth'});});
  $('copy-link').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(root.location.href);status.textContent='Case link copied — ready to paste and share.';$('copy-link').textContent='Copied ✓';setTimeout(()=>$('copy-link').textContent='Copy case link',3000);}catch{status.textContent='Copy unavailable. Use the address bar to share this case.';}});
  $('copy-text').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(shareText(current,root.location.href));status.textContent='Case text copied.';}catch{status.textContent='Copy unavailable in this browser.';}});
  function wrap(ctx,text,x,y,maxWidth,lineHeight,maxLines=99){let line='',count=0;const words=text.split(/\s+/).flatMap(word=>{if(ctx.measureText(word).width<=maxWidth)return[word];const chunks=[];let chunk='';for(const ch of word){if(chunk&&ctx.measureText(chunk+ch).width>maxWidth){chunks.push(chunk);chunk=ch;}else chunk+=ch;}if(chunk)chunks.push(chunk);return chunks;});for(const word of words){const trial=line?line+' '+word:word;if(ctx.measureText(trial).width>maxWidth&&line){ctx.fillText(line,x,y);y+=lineHeight;count++;line=word;if(count>=maxLines-1)break;}else line=trial;}if(line){ctx.fillText(line,x,y);y+=lineHeight;}return y;}
  function renderPoster(c,canvas){
    canvas.width=1080;canvas.height=1350;const g=canvas.getContext('2d');const W=1080,H=1350;
    g.fillStyle='#f6f0e2';g.fillRect(0,0,W,H);
    for(let i=0;i<2200;i++){const x=(i*7919)%W,y=(i*3571)%H;g.fillStyle=i%3?'rgba(75,58,43,.035)':'rgba(255,255,255,.15)';g.fillRect(x,y,2,2);}
    g.strokeStyle='#282a26';g.lineWidth=3;g.strokeRect(40,40,1000,1270);g.lineWidth=1;g.strokeRect(52,52,976,1246);
    g.fillStyle='#252924';g.font='700 25px Arial';g.fillText('THE USEFUL MYTH BUREAU',90,110);g.textAlign='right';g.fillText(c.serial,990,110);g.textAlign='left';
    g.strokeStyle='#252924';g.beginPath();g.moveTo(90,142);g.lineTo(990,142);g.stroke();
    g.fillStyle=c.color;g.font='700 21px Arial';g.fillText('OFFICIAL CASE FILE  /  FICTIONAL',90,200);
    g.font='700 28px Arial';wrap(g,c.name.toUpperCase(),90,256,660,37,2);
    g.save();g.translate(875,250);g.rotate(-.16);g.strokeStyle=c.color;g.lineWidth=5;g.strokeRect(-112,-52,224,104);g.fillStyle=c.color;g.textAlign='center';g.font='700 22px Arial';g.fillText('STAMPED',0,-6);g.font='700 16px Arial';g.fillText(c.short,0,24);g.restore();
    g.fillStyle='#252924';g.font='700 62px Georgia';let y=wrap(g,c.title,90,375,880,70,3);
    g.fillStyle=c.color;g.font='700 20px Arial';g.fillText('OFFICIAL RISK CLASSIFICATION',90,y+30);g.font='700 27px Arial';g.fillText(c.risk,90,y+68);
    y+=125;g.fillStyle='#252924';g.font='29px Georgia';y=wrap(g,c.finding,90,y,890,41,5)+28;
    const field=(label,value)=>{g.fillStyle=c.color;g.font='700 19px Arial';g.fillText(label,90,y);y+=31;g.fillStyle='#252924';g.font='24px Arial';y=wrap(g,value,90,y,890,34,3)+25;};
    field('FIELD WITNESS NOTE',c.witness);field('RECOMMENDED CITIZEN PROTOCOL',c.protocol);field('EXHIBIT TAG',c.exhibit);
    g.strokeStyle='#aaa18e';g.beginPath();g.moveTo(90,1220);g.lineTo(990,1220);g.stroke();g.fillStyle='#252924';g.font='700 23px Arial';g.fillText('The Useful Myth Bureau',90,1260);g.textAlign='right';g.font='18px Arial';g.fillText('Filed for amusement only.',990,1260);g.textAlign='left';return canvas;
  }
  $('download').addEventListener('click',()=>{try{const canvas=renderPoster(current,$('poster-canvas'));canvas.toBlob(blob=>{if(!blob){status.textContent='PNG export failed.';return;}const url=URL.createObjectURL(blob),a=doc.createElement('a');a.href=url;a.download=`useful-myth-bureau-${current.serial.toLowerCase()}.png`;doc.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);status.textContent='1080 × 1350 PNG downloaded.';},'image/png');}catch{status.textContent='PNG export unavailable in this browser.';}});
  const list=$('presets');PRESETS.forEach((p,i)=>{const b=doc.createElement('button');b.type='button';b.dataset.preset=i;b.textContent=p[0];list.append(b);});
  root.addEventListener('hashchange',()=>{const c=decodeCase(root.location.hash);if(c)show(c,true);});
  const linked=decodeCase(root.location.hash);if(linked)show(linked,true);
})(typeof globalThis!=='undefined'?globalThis:this);
