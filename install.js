(() => {
 'use strict';
 let installPrompt=null;
 const button=document.getElementById('flipInstall'),message=document.getElementById('flipInstallStatus');
 const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 function update(){button.hidden=standalone();if(standalone())message.textContent='FLIP ist als App geöffnet.'}
 window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;update()});
 window.addEventListener('appinstalled',()=>{installPrompt=null;button.hidden=true;message.textContent='FLIP wurde installiert.'});
 button.onclick=async()=>{
  if(installPrompt){const prompt=installPrompt;installPrompt=null;await prompt.prompt();const choice=await prompt.userChoice;message.textContent=choice.outcome==='accepted'?'FLIP wird installiert.':'Installation abgebrochen.';return}
  message.textContent=/iPhone|iPad|iPod/.test(navigator.userAgent)?'Safari: Teilen → Zum Home-Bildschirm. Name: FLIP.':'Browsermenü → App installieren oder Zum Startbildschirm hinzufügen. Name: FLIP.';
 };
 if('serviceWorker' in navigator&&location.protocol==='https:'){
  const registration=navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});registration.catch(()=>{});
  // Reopened installed windows may resume from memory instead of navigating.
  window.addEventListener('pageshow',event=>{if(event.persisted)registration.then(worker=>worker.update()).catch(()=>{})});
 }
 update();
})();
