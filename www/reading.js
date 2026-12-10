(() => {
  const $ = id => document.getElementById(id);
  const lessons = [
    {title:"J’écoute et je reconnais les sons",goal:"J'entends les voyelles et le son m.",teach:"L'adulte prononce lentement le son /m/ : les lèvres se ferment et la voix vibre. L'enfant regarde, écoute, puis répète. On ne dit pas « meuh » : on prononce le son bref /m/.",sounds:["a","i","o","u","é","m"],syllables:["ma","mi","mo","mu","mé","mou"],words:["ami","Mimi","Mia"],sentences:["Mimi a un ami."],story:"Mimi a un ami. Mia est son amie.",question:{q:"Quel mot commence par le son /m/ ?",choices:["ami","Lola","lune"],answer:"ami",why:"Ami contient le son /m/."}},
    {title:"Je lis les syllabes avec l et m",goal:"Je fusionne une consonne et une voyelle.",teach:"L'adulte montre chaque syllabe, prononce le son de la consonne, puis enchaîne sans pause avec la voyelle. L'enfant suit du doigt et relit plusieurs fois.",sounds:["l","m","a","i","o","u"],syllables:["la","li","lo","lu","ma","mi","mo","mu"],words:["Lili","Lola","Mali","ami"],sentences:["Lola a lu.","Lili a lu."],story:"Lola a lu. Lili a lu. Les deux amies sourient.",question:{q:"Qui lit ?",choices:["Lili","papa","Safi"],answer:"Lili",why:"Le texte dit : Lili lit."}},
    {title:"Je découvre s et r",goal:"Je lis de nouvelles syllabes et des mots courts.",teach:"Faire entendre /s/ comme dans sac et /r/ comme dans rue. Faire lire les syllabes sans ajouter de voyelle après la consonne.",sounds:["s","r","a","i","o","u"],syllables:["sa","si","so","su","ra","ri","ro","ru"],words:["Sara","Sami","rira","sari"],sentences:["Sara rit.","Sami rit."],story:"Sara rit. Sami rit. Sara et Sami sont amis.",question:{q:"Qui rit dans le texte ?",choices:["Sara et Sami","Lola seule","Le chat"],answer:"Sara et Sami",why:"Sara et Sami rient dans le texte."}},
    {title:"Je lis avec f et v",goal:"Je distingue /f/ et /v/ et je lis des mots décodables.",teach:"Pour /f/, l'air passe entre les dents et la lèvre. Pour /v/, la voix vibre. L'adulte fait comparer les deux sons puis les syllabes.",sounds:["f","v","a","i","o","u"],syllables:["fa","fi","fo","fu","va","vi","vo","vu"],words:["vélo","fil","villa","film"],sentences:["Ali a le vélo.","Le fil file."],story:"Ali a le vélo. Il va. Sami arrive.",question:{q:"Que possède Ali ?",choices:["Un vélo","Un bateau","Un ballon"],answer:"Un vélo",why:"La première phrase dit qu'Ali a un vélo."}},
    {title:"Je lis des syllabes, des mots et un petit texte",goal:"Je rassemble ce que j'ai appris et je lis avec moins d'aide.",teach:"Réviser les sons déjà étudiés. L'enfant lit d'abord les syllabes, puis les mots, puis les phrases. Ne pas faire deviner à partir de l'image : l'enfant doit regarder les lettres.",sounds:["m","l","s","r","f","v"],syllables:["ma","li","sa","ro","fi","vu","la","mi"],words:["ami","Lili","Sara","Sami","vélo","moto"],sentences:["Sara a le vélo.","Lili a lu."],story:"Lili a lu. Sara a le vélo. Sami a lu. Les amis rient.",question:{q:"Que font les amis ?",choices:["Ils lisent.","Ils dorment.","Ils nagent."],answer:"Ils lisent.",why:"Le texte dit que les amis lisent et rient."}}
  ];
  const key="mon-ecole-lecture-debutant-v1";
  let progress={done:[],scores:{}};
  try{progress=JSON.parse(localStorage.getItem(key))||progress;}catch(_){}
  let current=0;
  const panel=$("readingLesson"), status=$("readingProgress"), week=$("readingWeek");
  if(!panel||!week)return;
  lessons.forEach((l,i)=>{const o=document.createElement("option");o.value=i;o.textContent="Semaine "+(i+1)+" — "+l.title;week.append(o);});
  function save(){localStorage.setItem(key,JSON.stringify(progress));renderStatus();}
  function renderStatus(){status.textContent="Semaines validées : "+progress.done.length+" / "+lessons.length;}
  function block(title,html){return '<section class="read-card"><h4>'+title+'</h4>'+html+'</section>';}
  function render(){
    current=Number(week.value)||0;const l=lessons[current];
    const buttons=arr=>arr.map(x=>'<button type="button" class="read-chip" data-say="'+x+'">'+x+'</button>').join(" ");
    panel.innerHTML='<h3>Semaine '+(current+1)+' : '+l.title+'</h3><p><b>Mon objectif :</b> '+l.goal+'</p>'+
      block("1. J'écoute",'<p>'+l.teach+'</p><p class="read-help">Adulte : dites le son, l’enfant écoute puis répète. Faites des séances courtes de 10 à 15 minutes.</p>')+
      block("2. Je reconnais les lettres et les sons",'<div class="read-chips">'+buttons(l.sounds)+'</div>')+
      block("3. Je lis les syllabes",'<p class="read-help">Je regarde chaque syllabe et je la lis sans deviner.</p><div class="read-chips">'+buttons(l.syllables)+'</div>')+
      block("4. Je lis les mots",'<div class="read-chips">'+buttons(l.words)+'</div>')+
      block("5. Je lis les phrases",'<div class="read-lines">'+l.sentences.map(s=>'<p>'+s+'</p>').join("")+'</div>')+
      block("6. Mon petit texte",'<p class="read-story">'+l.story+'</p><p class="read-help">L’adulte lit une fois en montrant les mots. Ensuite, l’enfant relit avec aide, puis seul s’il peut.</p>')+
      block("7. Je vérifie ma compréhension",'<p><b>'+l.question.q+'</b></p><div class="read-choices">'+l.question.choices.map(c=>'<button type="button" class="read-choice" data-answer="'+c.replace(/"/g,'&quot;')+'">'+c+'</button>').join("")+'</div><p id="readingFeedback" aria-live="polite"></p>')+
      '<button type="button" id="readingDone" class="read-done">J’ai terminé cette semaine</button>';
    panel.querySelectorAll("[data-say]").forEach(b=>b.addEventListener("click",()=>{const t=b.dataset.say;if("speechSynthesis" in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="fr-FR";u.rate=.78;speechSynthesis.speak(u);}else{b.classList.toggle("read-selected");}}));
    panel.querySelectorAll("[data-answer]").forEach(b=>b.addEventListener("click",()=>{const good=b.dataset.answer===l.question.answer;const f=$("readingFeedback");f.textContent=good?"Bravo ! "+l.question.why:"On réessaie. "+l.question.why;f.className=good?"read-good":"read-try";progress.scores[current]=good?1:0;save();}));
    $("readingDone").addEventListener("click",()=>{if(!progress.done.includes(current))progress.done.push(current);save();$("readingDone").textContent="Semaine enregistrée ✓";});
  }
  week.addEventListener("change",render);render();renderStatus();
})();

/* Générateur de fiches hebdomadaires à partir des textes importés */
(() => {
 const $=id=>document.getElementById(id),esc=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const storeKey="mon-ecole-fiches-auto-v1";let db={worksheets:[]};try{db=Object.assign(db,JSON.parse(localStorage.getItem(storeKey))||{});}catch(e){}
 const file=$("readingSourceFile"),area=$("readingSourceText"),msg=$("readingImportStatus"),list=$("readingGeneratedList");
 if(!file||!area||!list)return;
 const stop=new Set("alors au aux avec ce ces dans de des du elle en et eux il ils je la le les leur lui ma mais me même mes moi mon ne nos notre nous on ou par pas pour que qui sa se ses son sur ta te tes toi ton tu un une vos votre vous est sont était avoir être faire plus très comme quand".split(" "));
 const clean=s=>s.replace(/\u00ad/g,"").replace(/-\s*\n/g,"").replace(/\s+/g," ").trim();
 function syllabes(mot){
  const w=String(mot||"").toLocaleLowerCase("fr").replace(/[’']/g,"");
  const vowels=/[aeiouyàâäéèêëîïôöùûüœ]/;
  if(w.length<4)return w;
  const nuclei=[];for(let i=0;i<w.length;i++){if(vowels.test(w[i])){if(i>0&&w[i]==="e"&&w[i-1]==="u")continue;nuclei.push(i);}}
  if(nuclei.length<2)return w;
  const cuts=[];
  for(let n=0;n<nuclei.length-1;n++){
   const left=nuclei[n],right=nuclei[n+1];let cluster=w.slice(left+1,right);
   if(!cluster)continue;
   if(/^(ch|ph|th|gn|qu|br|bl|dr|tr|cr|gr|fr|vr|pr|pl|cl|gl|fl)$/.test(cluster))cuts.push(left+1);
   else if(cluster.length===1)cuts.push(left+1);
   else if(cluster.length>=2){
    const digraph=/^(ch|ph|th|gn|qu)$/;
    if(digraph.test(cluster))cuts.push(left+1);
    else cuts.push(right-1);
   }
  }
  let start=0,parts=[];cuts.forEach(c=>{if(c>start&&c<w.length){parts.push(w.slice(start,c));start=c;}});
  parts.push(w.slice(start));return parts.filter(Boolean).join("·");
 }
 function build(text,n,title){
  const words=text.match(/[A-Za-zÀ-ÖØ-öø-ÿŒœÆæ]+(?:['’][A-Za-zÀ-ÖØ-öø-ÿŒœÆæ]+)?/g)||[],freq={};
  words.forEach(x=>{let w=x.toLocaleLowerCase("fr").replace(/[’']/g,"");if(w.length>=3&&!stop.has(w))freq[w]=(freq[w]||0)+1;});
  const complexity=/^(ch|ph|th|gn|qu|ill|eill|euil|ail|eil|ouil|tion|sion)|[bcdfghjklmnpqrstvwxz]{3}|[àâäéèêëîïôöùûüœ]/i;
  const score=word=>{const parts=syllabes(word).split("·").length;const rare=Math.max(0,4-(freq[word]||1));const clusters=(word.match(/[bcdfghjklmnpqrstvwxz]{2,}/gi)||[]).length;return parts*4+Math.min(word.length,12)*0.45+clusters*1.5+(complexity.test(word)?2:0)+rare*0.25;};
  const limit=40;
  const selected=Object.entries(freq).sort((a,b)=>score(b[0])-score(a[0])||a[0].localeCompare(b[0],"fr")).slice(0,limit).map(([word,count])=>({word,count,syllabes:syllabes(word)}));
  return {id:"fiche-"+n+"-"+Date.now(),week:Number(n),title:title||"Texte de la semaine "+n,text,words:selected,validated:false};
 }
 function render(){
  const arr=db.worksheets||[];
  list.innerHTML=arr.length?'<h4>Fiches créées</h4>'+arr.sort((a,b)=>a.week-b.week).map(w=>'<article class="read-auto-card"><b>Semaine '+w.week+' — '+esc(w.title)+'</b><p>'+w.words.length+' mots proposés • '+(w.validated?"Validée":"À vérifier")+'</p><button data-show="'+esc(w.id)+'">Voir la fiche</button><button data-valid="'+esc(w.id)+'">'+(w.validated?"Dévalider":"Valider")+'</button></article>').join(""):'<p class="muted">Aucune fiche créée.</p>';
  list.querySelectorAll("[data-show]").forEach(b=>b.onclick=()=>show(b.dataset.show));
  list.querySelectorAll("[data-valid]").forEach(b=>b.onclick=()=>{let w=arr.find(x=>x.id===b.dataset.valid);w.validated=!w.validated;save();render();});
 }
 function save(){try{localStorage.setItem(storeKey,JSON.stringify(db));}catch(e){}}
 function show(id){
  const w=db.worksheets.find(x=>x.id===id);if(!w)return;let old=$("readingSheetPreview");if(old)old.remove();
  let box=document.createElement("section");box.id="readingSheetPreview";box.className="read-auto-card";
  box.innerHTML='<h3>Fiche de lecture — Semaine '+w.week+'</h3><h4>'+esc(w.title)+'</h4><p>Je lis les syllabes, je les assemble, puis je lis le mot entier.</p><div class="read-auto-words">'+w.words.map((x,i)=>'<div class="read-auto-word"><span>'+(i+1)+'.</span><strong>'+esc(x.syllabes).replace(/·/g,' – ')+'</strong><p>'+esc(x.word)+'</p><button data-audio="'+esc(x.word)+'">🔊 Écouter</button></div>').join("")+'</div><h4>Je relis le texte</h4><p class="read-source-text">'+esc(w.text)+'</p><p class="muted">Découpage automatique à vérifier par l’enseignant avant utilisation.</p>';
  list.append(box);box.querySelectorAll("[data-audio]").forEach(b=>b.onclick=()=>{if("speechSynthesis"in window){speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(b.dataset.audio);u.lang="fr-FR";u.rate=.72;speechSynthesis.speak(u);}});box.scrollIntoView({behavior:"smooth"});
 }
 file.onchange=async()=>{
  let f=file.files&&file.files[0];if(!f)return;msg.textContent="Lecture du fichier…";
  try{
   if(f.name.toLowerCase().endsWith(".txt")){area.value=clean(await f.text());msg.textContent="Texte importé. Vérifiez les textes et les semaines.";}
   else{
    let lib=window.pdfjsLib||window.PDFJS;
    if(!lib||!lib.getDocument){msg.textContent="Extraction PDF non disponible dans cette version hors ligne. Copiez le texte du manuel dans la zone, ou importez un fichier TXT.";return;}
    let pdf=await lib.getDocument({data:await f.arrayBuffer()}).promise,pages=[];
    for(let i=1;i<=pdf.numPages;i++){let p=await pdf.getPage(i),t=await p.getTextContent();pages.push(t.items.map(x=>x.str).join(" "));}
    area.value=clean(pages.join("\n\n"));msg.textContent=pdf.numPages+" pages extraites. L’application va chercher les titres « Semaine 1 », « Semaine 2 », etc.";
   }
  }catch(e){msg.textContent="Import impossible : "+e.message;}
 };
 $("readingGenerate").onclick=()=>{
  let text=area.value.trim();if(text.length<30){msg.textContent="Ajoutez le texte du manuel avant de créer les fiches.";return;}
  let sections=[...text.matchAll(/(?:^|\n)\s*(?:semaine|sem\.?)\s*(\d{1,2})\s*[:\-–.]?\s*([^\n]*)/gim)];
  let made=[];
  if(sections.length>1){
   for(let i=0;i<sections.length;i++){let start=sections[i].index+sections[i][0].length,end=i+1<sections.length?sections[i+1].index:text.length,body=clean(text.slice(start,end));if(body.length>30)made.push(build(body,sections[i][1],sections[i][2].trim()));}
  }
  if(!made.length){let n=Number($("readingSourceWeek").value)||1;made=[build(text,n,$("readingSourceTitle").value.trim())];}
  made.forEach(w=>{let i=db.worksheets.findIndex(x=>x.week===w.week);if(i>=0)db.worksheets[i]=w;else db.worksheets.push(w);});
  save();render();msg.textContent=made.length+" fiche(s) créée(s). Vérifiez les mots et les syllabes avant validation.";show(made[0].id);
 };
 $("readingPrint").onclick=()=>{if(!$("readingSheetPreview")){msg.textContent="Ouvrez d’abord une fiche.";return;}window.print();};
 render();
})();