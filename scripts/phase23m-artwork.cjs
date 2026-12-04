// Phase 23M.3: apply to a current production-derived index.html, not the stale dev page.
const fs=require('node:fs');
const path=process.argv[2];
if(!path)throw Error('Usage: node phase23m-artwork.cjs <index.html>');
let h=fs.readFileSync(path,'utf8');
function replace(a,b){if(h.split(a).length!==2)throw Error('Expected exactly one match: '+a.slice(0,100));h=h.replace(a,()=>b)}
const start=h.indexOf('function getAchievementIcon(name){'),end=h.indexOf('/* Phase 15A',start);
if(start<0||end<0)throw Error('Resolver anchors missing');
h=h.slice(0,start)+`function achievementArtworkCandidates(name,saved=''){
 const key=normAchievementName(name);
 if(!key)return [];
 const local=window.HOI4LocalArtwork?.[key];
 return [...new Set([local,achievementIcons[name],PHASE18I_MISSING_ARTWORK_REPAIRS[key],getCanonicalWikiAchievementIcon(name),achievementArtworkOverrides[key],getAchievementIconIndex()[key],saved].filter(u=>typeof u==='string'&&u.length))];
}
function getAchievementIcon(name){return achievementArtworkCandidates(name)[0]||''}
function artworkAttr(v){return String(v||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function achievementImageError(img){
 const candidates=achievementArtworkCandidates(img.dataset.achievement,img.dataset.savedIcon);
 const attempted=Number(img.dataset.artworkAttempt||0)+1;
 img.dataset.artworkAttempt=String(attempted);
 if(attempted<candidates.length){img.src=candidates[attempted];return}
 img.style.display='none';
 const fallback=img.nextElementSibling;
 if(fallback&&fallback.matches('.ach-icon,.campaign-log-fallback,.campaign-history-fallback,.mission-ach-fallback'))fallback.style.display='grid';
}
function bindAchievementArtwork(img,name,saved=''){
 img.dataset.achievement=name||'';img.dataset.savedIcon=saved;img.dataset.artworkAttempt='0';
 img.onerror=()=>achievementImageError(img);
 img.onload=()=>{img.style.display='block';const f=img.nextElementSibling;if(f&&f.matches('.mission-ach-fallback'))f.style.display='none'};
 const src=achievementArtworkCandidates(name,saved)[0];
 if(src){img.style.display='block';img.src=src;const f=img.nextElementSibling;if(f&&f.matches('.mission-ach-fallback'))f.style.display='none'}
 else{img.removeAttribute('src');img.style.display='none';const f=img.nextElementSibling;if(f&&f.matches('.mission-ach-fallback'))f.style.display='grid'}
}
`+h.slice(end);
const m=h.indexOf("const mi=document.getElementById('missionAchIcon'),mf=");
const n=h.indexOf("\n",m);
if(m<0||n<0)throw Error('Mission anchor missing');
h=h.slice(0,m)+"const mi=document.getElementById('missionAchIcon');mi.alt=a.name+' achievement icon';bindAchievementArtwork(mi,a.name);"+h.slice(n);
replace("art.src=src;art.style.display=src?'block':'none';","bindAchievementArtwork(art,x.achievement,x.icon||'');");
replace("class=\"ach-icon\" src=\"'+getAchievementIcon(a.name)+'\" alt=\"'+a.name+' Steam achievement icon\"","class=\"ach-icon\" data-achievement=\"'+artworkAttr(a.name)+'\" src=\"'+artworkAttr(getAchievementIcon(a.name))+'\" alt=\"'+artworkAttr(a.name)+' achievement icon\"");
for(const cls of ['campaign-log-icon','campaign-history-icon']){
 const old="x.icon?'<img class=\""+cls+"\" src=\"'+x.icon+'\"";
 replace(old,"achievementArtworkCandidates(x.achievement,x.icon)[0]?'<img class=\""+cls+"\" data-achievement=\"'+artworkAttr(x.achievement)+'\" data-saved-icon=\"'+artworkAttr(x.icon)+'\" src=\"'+artworkAttr(achievementArtworkCandidates(x.achievement,x.icon)[0])+'\"");
}

// Phase 23M.5: archive initializes before the later Steam script executes.
// Guard the early call; refresh archive and summary after Steam ownership migration.
replace("document.getElementById('completionPct').textContent=(all.length?Math.round(completed/all.length*100):0)+'%';updateSteamHomeSummary();","document.getElementById('completionPct').textContent=(all.length?Math.round(completed/all.length*100):0)+'%';if(typeof updateSteamHomeSummary==='function')updateSteamHomeSummary();");
replace("steamViewAchievements.addEventListener('click',()=>document.getElementById('navAchievements').click());updateSteamHomeSummary();","steamViewAchievements.addEventListener('click',()=>document.getElementById('navAchievements').click());renderAchievements();");
fs.writeFileSync(path,h);
console.log('Phase 23M.5 artwork and Steam initialization patch applied');
