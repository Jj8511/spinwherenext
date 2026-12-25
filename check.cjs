const {readFileSync}=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=readFileSync('site/index.html','utf8'), code=html.split('<script>')[1].split('</script>')[0];
const script=new vm.Script(code);
const nil=()=>{};
async function check(test){
 const {kind,channel,host='test.netlify.app',variant='general',dnt,fail,api,aff}=test;
 const url=new URL('https://'+host+'/?mode='+kind+'&utm_source='+channel+'&utm_content='+variant+'&other=private');
 let copied,shared;const events=[],draws=[],elm={};
 const ctx=new Proxy({measureText:t=>({width:String(t).length*20}),fillText:t=>draws.push(t)}, {get:(t,k)=>t[k]||(()=>ctx)});
 function element(id){
  const listeners={};
  return {id,value:'0',style:{},hidden:true,clientWidth:360,clientHeight:360,classList:{remove:nil,add:nil},focus:nil,select:nil,scrollTo:nil,scrollIntoView:nil,setAttribute:nil,removeAttribute(k){delete this[k]},getBoundingClientRect:()=>({top:0,bottom:300}),getContext:()=>ctx,addEventListener:(k,f)=>listeners[k]=f,click(){listeners.click?.();return this.onclick?.()},toBlob:nil};
 }
 for(const m of html.matchAll(/\bid="([^"]+)"/g))elm[m[1]]=element(m[1]);
 const document={getElementById:id=>{if(!elm[id]&&/^[cp]\d+$/.test(id))elm[id]=element(id);assert(elm[id],id);return elm[id]},querySelectorAll:()=>[],createElement:element};
 const nav={doNotTrack:dnt,clipboard:{writeText:async t=>{if(fail)throw Error('denied');copied=t}}};
 if(api)nav.share=async data=>{if(api==='abort')throw {name:'AbortError'};shared=data};
 const globals={document,URL,URLSearchParams,location:url,window:{},navigator:nav,matchMedia:q=>({matches:q.includes('reduced-motion')}),addEventListener:nil,innerWidth:390,innerHeight:840,devicePixelRatio:1,scrollY:0,requestAnimationFrame:f=>{if(f.name==='f')f(99999)},performance:{now:()=>0},setTimeout:f=>f(),ResizeObserver:class{observe(){}},fetch:(p,opt)=>{events.push(p);assert.equal(opt.referrerPolicy,'no-referrer');return fail?Promise.reject(Error('offline')):Promise.resolve()}};
 if(aff) new vm.Script(code.replace('approvedActivities.get(full(pick))',JSON.stringify(aff))).runInNewContext(globals);
 else script.runInNewContext(globals);
 if(kind==='places'){
  await elm.go.click();assert.match(elm.say.textContent,/at least two/);
  for(const [k,v] of ['TownA','TownB'].entries())elm.fields.oninput({target:{id:'p'+k,value:v}});
 }
 if(kind==='sign')elm.bday.onchange({target:{value:'1999-02-15'}});
 await elm.go.click();
 assert.equal(elm.result.hidden,false);
 assert.equal(elm.tours.hidden,!(aff==='https://www.viator.com/test'&&kind!=='places'&&host.endsWith('netlify.app')));
 assert.equal(elm.commission.hidden,elm.tours.hidden);
 assert.match(elm.stay.href,/booking.com/);
 elm.fly.click();elm.stay.click();elm.save.click();assert(draws.includes(host));
 await elm.shareTrip.click();
 if(api==='abort')assert(!copied&&!shared);
 if(api==='native')assert.equal(shared.url,'https://'+host+'/?utm_source=friend'+(kind==='sign'?'':'&mode='+kind));
 await elm.copy.click();
 if(fail)copied=elm.shareText.value;
 assert(copied.includes('utm_source=friend')&&!copied.includes('private'));
 if(kind==='places')assert(copied.includes('TownA')!==copied.includes('TownB'));
 await elm.again.click();
 if(dnt==='1'||host.endsWith('github.io'))assert.deepEqual(events,[]);
 else{
 assert.equal(events.filter(p=>p.includes('spin_complete')).length,2);
 for(const action of ['page_load','spin_start','share_click','flight_click','stay_click','postcard_click'])assert(events.some(p=>p.includes('/'+action+'/')),action);
 assert(!/Town|1999|private/.test(events.join(',')));assert(events.includes('/sw-events/'+(channel==='bad'?'other':channel)+'/spin_complete/'+kind+'/'+variant));
 }
 console.log('PASS',kind,channel,api||'copy',events.length,elm.rname.textContent);
}
(async()=>{
for(const item of [
 {kind:'two',channel:'tiktok',variant:'besties',api:'native'},
 {kind:'places',channel:'youtube',variant:'shortlist',aff:'https://www.viator.com/test'},
 {kind:'sign',channel:'instagram',aff:'https://www.viator.com/test'},
 {kind:'sign',channel:'bad',host:'spinwherenext.github.io',aff:'https://www.viator.com/test'},
 {kind:'two',channel:'friend',api:'abort',dnt:'1'},
 {kind:'sign',channel:'bad',fail:true,aff:'https://viator.com.bad.invalid/test'}
])await check(item)
})().catch(e=>{console.error(e);process.exitCode=1});
