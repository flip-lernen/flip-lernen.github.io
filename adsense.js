(() => {
 'use strict';
 // Set true only after installing a Google-certified CMP and confirming AdSense approval.
 const enabled = false;
 const publisher = 'ca-pub-2195115515424785', slot = '7398076341';
 const host = document.getElementById('flipAdSenseSide');
 const status = document.getElementById('flipAdSenseStatus');
 const wide = matchMedia('(min-width: 1481px)');
 let consent = false, requested = false, loading = false;
 function eligible(){
  const state=window.FLIPAccount?.bannerState?.();
  return enabled && consent && wide.matches && state?.ready && !state.admin && document.body.dataset.flipView==='home' && document.getElementById('accountGate')?.hidden && !document.querySelector('dialog[open]') && !document.hidden && navigator.onLine!==false;
 }
 function update(){
  if(!eligible()){if(!host.hidden)host.hidden=true;return;}
  if(requested){if(host.children.length && host.hidden)host.hidden=false;return;}
  if(loading)return;
  loading=true;
  const script=document.createElement('script');script.async=true;script.crossOrigin='anonymous';
  script.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+publisher;
  script.onload=()=>{loading=false;if(!eligible())return;mount();};
  script.onerror=()=>{loading=false;requested=true;host.hidden=true;};
  if(window.adsbygoogle){loading=false;mount();}else document.head.append(script);
 }
 function mount(){
  if(requested||!eligible())return;
  requested=true;
  const label=document.createElement('small');label.textContent='Anzeige';
  const ad=document.createElement('ins');ad.className='adsbygoogle';ad.style.cssText='display:inline-block;width:120px;height:400px';ad.dataset.adClient=publisher;ad.dataset.adSlot=slot;
  host.append(label,ad);host.hidden=false;
  try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}catch{host.hidden=true;}
 }
 if(!enabled || !/^\d+$/.test(slot))return;
 status.textContent='Aktiviert · wartet auf CMP-Freigabe.';
 // Fail closed: only a successful, explicit TCF consent signal allows requests.
 // This is a conservative additional gate, not a replacement for a certified CMP.
 function bindCMP(){if(typeof window.__tcfapi!=='function')return;window.__tcfapi('addEventListener',2,(tc,ok)=>{
  if(!ok||!tc)return;
  if(!['tcloaded','useractioncomplete'].includes(tc.eventStatus))return;
  consent=tc.cmpStatus==='loaded' && !!tc.tcString && tc.vendor?.consents?.[755]===true && [1,3,4].every(p=>tc.purpose?.consents?.[p]===true);
  if(!consent&&requested){host.replaceChildren();host.hidden=true;}
  update();
 });}
 bindCMP();
 for(const event of ['flip-account-state','flip-view-change','online','focus'])window.addEventListener(event,update);
 document.addEventListener('visibilitychange',update);wide.addEventListener('change',update);
 new MutationObserver(update).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open','hidden','data-flip-view']});
})();
