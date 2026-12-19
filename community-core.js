(function(root){
 'use strict';
 const languages={la:'Latein',en:'Englisch',fr:'Französisch',es:'Spanisch',de:'Deutsch',it:'Italienisch',other:'Andere'};
 function cleanWords(words){if(!Array.isArray(words)||!words.length||words.length>1000)throw Error('Nutze 1 bis 1.000 Karten.');const seen=new Set(),out=[];for(const word of words){if(!Array.isArray(word)||typeof word[0]!=='string'||typeof word[1]!=='string')throw Error('Ungültige Karten.');const pair=word.slice(0,2).map(s=>s.trim());if(pair.some(s=>!s||s.length>300))throw Error('Karten dürfen je Seite 1–300 Zeichen enthalten.');const key=JSON.stringify(pair.map(s=>s.normalize('NFKC').toLocaleLowerCase('de')));if(!seen.has(key)){seen.add(key);out.push(pair)}}return out}
 function publication(box,description,language){const title=box.name?.trim();if(!title||title.length>64||description.length>280||!Object.hasOwn(languages,language)||box.deletedAt)throw Error('Prüfe Titel, Beschreibung und Sprache.');return {p_title:title,p_description:description.trim(),p_language:language,p_words:cleanWords(box.words)}}
 function importBox(item){return {name:item.title,words:cleanWords(item.words),levels:cleanWords(item.words).map(()=>0),correct:0,cover:({la:'latin',en:'english',fr:'french',es:'spanish',de:'german',it:'italian'})[item.language]||'original',communitySource:item.id,communitySourceRevision:item.revision}}
 const api={languages,cleanWords,publication,importBox};if(typeof module==='object'&&module.exports)module.exports=api;else root.FLIPCommunityCore=api;
})(typeof window==='object'?window:globalThis);
