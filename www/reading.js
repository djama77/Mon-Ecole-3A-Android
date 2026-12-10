(() => {
  const $ = id => document.getElementById(id);
  const lessons = [
    {title:"J’écoute et je reconnais les sons",goal:"J'entends les voyelles et le son m.",teach:"L'adulte prononce lentement le son /m/ : les lèvres se ferment et la voix vibre. L'enfant regarde, écoute, puis répète. On ne dit pas « meuh » : on prononce le son bref /m/.",sounds:["a","i","o","u","é","m"],syllables:["ma","mi","mo","mu","mé","mou"],words:["ami","mami","moto"],sentences:["Mami a un ami."],story:"Mami a un ami. Il a une moto.",question:{q:"Quel mot commence par le son /m/ ?",choices:["ami","moto","lune"],answer:"moto",why:"Moto commence par le son /m/."}},
    {title:"Je lis les syllabes avec l et m",goal:"Je fusionne une consonne et une voyelle.",teach:"L'adulte montre chaque syllabe, prononce le son de la consonne, puis enchaîne sans pause avec la voyelle. L'enfant suit du doigt et relit plusieurs fois.",sounds:["l","m","a","i","o","u"],syllables:["la","li","lo","lu","ma","mi","mo","mu"],words:["Lili","Lola","mali","milo"],sentences:["Lili lit.","Lola a lu."],story:"Lili lit. Lola lit aussi. Mami sourit.",question:{q:"Qui lit ?",choices:["Lili","papa","Safi"],answer:"Lili",why:"Le texte dit : Lili lit."}},
    {title:"Je découvre s et r",goal:"Je lis de nouvelles syllabes et des mots courts.",teach:"Faire entendre /s/ comme dans sac et /r/ comme dans rue. Faire lire les syllabes sans ajouter de voyelle après la consonne.",sounds:["s","r","a","i","o","u"],syllables:["sa","si","so","su","ra","ri","ro","ru"],words:["Sara","Sami","rira","sari"],sentences:["Sara rit.","Sami a ri."],story:"Sara rit. Sami rit aussi. Ils sont amis.",question:{q:"Qui rit dans le texte ?",choices:["Sara et Sami","Lola seule","Le chat"],answer:"Sara et Sami",why:"Sara et Sami rient dans le texte."}},
    {title:"Je lis avec f et v",goal:"Je distingue /f/ et /v/ et je lis des mots décodables.",teach:"Pour /f/, l'air passe entre les dents et la lèvre. Pour /v/, la voix vibre. L'adulte fait comparer les deux sons puis les syllabes.",sounds:["f","v","a","i","o","u"],syllables:["fa","fi","fo","fu","va","vi","vo","vu"],words:["vélo","fil","villa","film"],sentences:["Ali a un vélo.","Le fil file."],story:"Ali a un vélo. Il va vite. Il voit Sami.",question:{q:"Que possède Ali ?",choices:["Un vélo","Un bateau","Un ballon"],answer:"Un vélo",why:"La première phrase dit qu'Ali a un vélo."}},
    {title:"Je lis des syllabes, des mots et un petit texte",goal:"Je rassemble ce que j'ai appris et je lis avec moins d'aide.",teach:"Réviser les sons déjà étudiés. L'enfant lit d'abord les syllabes, puis les mots, puis les phrases. Ne pas faire deviner à partir de l'image : l'enfant doit regarder les lettres.",sounds:["m","l","s","r","f","v"],syllables:["ma","li","sa","ro","fi","vu","la","mi"],words:["ami","Lili","Sara","Sami","vélo","moto"],sentences:["Sara a un vélo.","Sami lit avec Lili."],story:"Lili lit. Sara arrive. Sami a un vélo. Les amis lisent et rient.",question:{q:"Que font les amis ?",choices:["Ils lisent.","Ils dorment.","Ils nagent."],answer:"Ils lisent.",why:"Le texte dit que les amis lisent et rient."}}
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