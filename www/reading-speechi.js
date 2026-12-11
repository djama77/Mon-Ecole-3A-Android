(() => {
  "use strict";
  const root = document.getElementById("speechiReadingLab");
  if (!root) return;
  const $ = (id) => document.getElementById(id);
  const feedback = $("speechiFeedback");
  if (feedback) feedback.setAttribute("aria-live", "polite");
  const progressNode = $("speechiProgress");
  const lessonSelect = $("speechiSound");
  const activity = $("speechiActivity");
  const storageKey = "mon-ecole-speechi-reading-v1";
  const sounds = [
    {id:"ou",label:"OU – ou",phoneme:"ou",words:[["poule","pou-le"],["bouche","bou-che"],["souris","sou-ris"],["mouton","mou-ton"]],syllables:["pou","le","bou","che","sou","ris","ma","son"],target:"poule",soundWords:["poule","loup","souris"],otherWords:["bateau","maison","vélo"],graphemes:["ou","oi","an","ch"],answer:"ou"},
    {id:"oi",label:"OI – oi",phoneme:"oi",words:[["voiture","voi-ture"],["poisson","pois-son"],["oiseau","oi-seau"],["boîte","boî-te"]],syllables:["voi","ture","pois","son","oi","seau","ma","man"],target:"voiture",soundWords:["voiture","poisson","oiseau"],otherWords:["poule","bateau","lune"],graphemes:["oi","ou","on","ch"],answer:"oi"},
    {id:"an",label:"AN – an",phoneme:"an",words:[["maman","ma-man"],["pantalon","pan-ta-lon"],["branche","bran-che"],["orange","o-ran-ge"]],syllables:["ma","man","pan","ta","lon","bran","che","la"],target:"maman",soundWords:["maman","branche","orange"],otherWords:["poule","vélo","lune"],graphemes:["an","oi","ou","in"],answer:"an"},
    {id:"on",label:"ON – on",phoneme:"on",words:[["ballon","bal-lon"],["maison","mai-son"],["mouton","mou-ton"],["montre","mon-tre"]],syllables:["bal","lon","mai","son","mou","ton","mon","tre"],target:"ballon",soundWords:["ballon","mouton","montre"],otherWords:["poule","vélo","lune"],graphemes:["on","an","oi","ou"],answer:"on"},
    {id:"ch",label:"CH – ch",phoneme:"ch",words:[["cheval","che-val"],["chemin","che-min"],["chocolat","cho-co-lat"],["chapeau","cha-peau"]],syllables:["che","val","min","cho","co","lat","cha","peau"],target:"cheval",soundWords:["cheval","chemin","chapeau"],otherWords:["poule","ballon","lune"],graphemes:["ch","gn","ph","ou"],answer:"ch"},
    {id:"in",label:"IN – in",phoneme:"in",words:[["lapin","la-pin"],["matin","ma-tin"],["jardin","jar-din"],["sapin","sa-pin"]],syllables:["la","pin","ma","tin","jar","din","sa","pin"],target:"lapin",soundWords:["lapin","matin","sapin"],otherWords:["poule","ballon","cheval"],graphemes:["in","an","oi","ou"],answer:"in"}
  ];

  const extraWords = {
    ou: [["genou","ge-nou"],["hibou","hi-bou"],["bijou","bi-jou"],["caillou","cail-lou"],["couleur","cou-leur"],["poussin","pou-ssin"],["fourmi","four-mi"],["couronne","cou-ronne"],["moulin","mou-lin"],["bouchon","bou-chon"],
      ["roue","roue"],["joue","joue"],["rouge","rou-ge"],["route","rou-te"],["soupe","sou-pe"],["groupe","grou-pe"],["trou","trou"],["clou","clou"],["cou","cou"],["fou","fou"],["jour","jour"],["toujours","tou-jours"],["autour","au-tour"],["beaucoup","beau-coup"],["douceur","dou-ceur"],["poulet","pou-let"],["poupée","pou-pée"],["four","four"],["loup","loup"],["mouche","mou-che"],["douche","dou-che"],["loupe","lou-pe"],["outil","ou-til"],["nounours","nou-nours"],["coucou","cou-cou"],["couper","cou-per",["boulanger","bou-lan-ger"],["couverture","cou-ver-tu-re"],["poudre","pou-dre"],["pouvoir","pou-voir"],["pouce","pou-ce"],["poussette","pous-sette"],["courgette","cour-gette"],["gourde","gour-de"],["surtout","sur-tout"],["courage","cou-ra-ge"],["secouer","se-cou-er"]]],
    oi: [["étoile","é-toi-le"],["armoire","ar-moi-re"],["histoire","his-toi-re"],["trois","trois"],["doigt","doigt"],["froid","froid"],["croissant","crois-sant"],["boisson","bois-son"],["miroir","mi-roir"],["toiture","toi-tu-re"],
      ["roi","roi"],["noix","noix"],["voix","voix"],["choix","choix"],["toit","toit"],["bois","bois"],["soir","soir"],["poire","poi-re"],["boire","boi-re"],["voir","voir"],["croire","croi-re"],["soie","soie"],["foire","foi-re"],["croix","croix"],["emploi","em-ploi"],["mouchoir","mou-choir"],["tiroir","ti-roir"],["couloir","cou-loir"],["pourquoi","pour-quoi"],["parfois","par-fois"],["voile","voi-le"],["joie","joie"],["mois","mois"],["arrosoir","ar-ro-soir"],["baignoire","bai-gnoi-re"],["passoire","pas-soi-re",["moi","moi"],["toi","toi"],["soit","soit"],["proie","proie"],["foin","foin"],["coin","coin"],["loin","loin"],["point","point"],["moins","moins"],["soigner","soi-gner"],["voici","voi-ci"]]],
    an: [["enfant","en-fant"],["chanteur","chan-teur"],["dimanche","di-man-che"],["manteau","man-teau"],["camping","cam-ping"],["dans","dans"],["rangée","ran-gée"],["blanche","blan-che"],["chambre","cham-bre"],["danse","dan-se"],
      ["banc","banc"],["chant","chant"],["grand","grand"],["blanc","blanc"],["serpent","ser-pent"],["dent","dent"],["vent","vent"],["pendant","pen-dant"],["plante","plan-te"],["champ","champ"],["campagne","cam-pa-gne"],["ange","an-ge"],["danger","dan-ger"],["rang","rang"],["gant","gant"],["tante","tan-te"],["orangeade","o-ran-gea-de"],["marchand","mar-chand"],["ruban","ru-ban"],["paysan","pay-san"],["chanson","chan-son"],["vendredi","ven-dre-di"],["ensemble","en-sem-ble"],["lampe","lam-pe"],["enfantin","en-fan-tin"],["grand-mère","grand-mè-re",["manche","man-che"],["bande","ban-de"],["sang","sang"],["planche","plan-che"],["français","fran-çais"],["sanglier","san-glier"],["chantier","chan-tier"],["danseur","dan-seur"],["rangement","ran-ge-ment"],["pendule","pen-du-le"],["branchette","bran-chette"]]],
    on: [["cochon","co-chon"],["savon","sa-von"],["chanson","chan-son"],["pont","pont"],["rond","rond"],["concombre","con-com-bre"],["oncle","on-cle"],["montagne","mon-ta-gne"],["réponse","ré-pon-se"],["wagon","wa-gon"],
      ["bon","bon"],["front","front"],["monde","mon-de"],["poêlon","poê-lon"],["tombe","tom-be"],["onze","on-ze"],["ombre","om-bre"],["nombre","nom-bre"],["long","long"],["blond","blond"],["carton","car-ton"],["bouton","bou-ton"],["garçon","gar-çon"],["saison","sai-son"],["salon","sa-lon"],["camion","ca-mion"],["citron","ci-tron"],["marron","mar-ron"],["content","con-tent"],["compter","comp-ter"],["compagnon","com-pa-gnon"],["pardon","par-don"],["bouchon","bou-chon"],["poisson","pois-son"],["pantalon","pan-ta-lon"],["maçon","ma-çon",["maçonnerie","ma-çon-ne-rie"],["réunion","ré-u-nion"],["mignon","mi-gnon"],["biberon","bi-be-ron"],["pompier","pom-pier"],["ponton","pon-ton"],["bonbon","bon-bon"],["confiture","con-fi-tu-re"],["conduire","con-dui-re"],["raconter","ra-con-ter"],["monter","mon-ter"]]],
    ch: [["machine","ma-chi-ne"],["marché","mar-ché"],["vache","va-che"],["bûche","bû-che"],["fourchette","four-chette"],["chouette","chou-ette"],["chemise","che-mi-se"],["rocher","ro-cher"],["cheminée","che-mi-née"],["riche","ri-che"],
      ["chat","chat"],["chien","chien"],["chaise","chai-se"],["chou","chou"],["chenille","che-nille"],["poche","po-che"],["affiche","af-fi-che"],["chercher","cher-cher"],["acheter","a-che-ter"],["chameau","cha-meau"],["château","châ-teau"],["chaussette","chaus-sette"],["chaussure","chaus-su-re"],["cloche","clo-che"],["douche","dou-che"],["tache","ta-che"],["moustache","mous-ta-che"],["branche","bran-che"],["dimanche","di-man-che"],["chou-fleur","chou-fleur"],["chiffon","chif-fon"],["chicorée","chi-co-rée"],["châle","châ-le"],["marcher","mar-cher"],["mousquet","mous-quet"],["écharpe","é-char-pe",["cochon","co-chon"],["marchandise","mar-chan-di-se"],["chiffre","chif-fre"],["chaleur","cha-leur"],["chasser","chas-ser"],["coucher","cou-cher"],["caché","ca-ché"],["chut","chut"],["richesse","ri-ches-se"],["chagrin","cha-grin"],["chacal","cha-cal"]]],
    in: [["singe","sin-ge"],["moulin","mou-lin"],["peinture","pein-tu-re"],["ceinture","cein-tu-re"],["voisin","voi-sin"],["coussin","cou-ssin"],["timbre","tim-bre"],["requin","re-quin"],["écrivain","é-cri-vain"],["cousin","cou-sin"],
      ["pain","pain"],["main","main"],["train","train"],["bain","bain"],["chemin","che-min"],["plein","plein"],["frein","frein"],["grain","grain"],["copain","co-pain"],["demain","de-main"],["magasin","ma-ga-sin"],["médecin","mé-de-cin"],["quinze","quin-ze"],["cinq","cinq"],["prince","prin-ce"],["fin","fin"],["faim","faim"],["vin","vin"],["dessin","des-sin"],["malin","ma-lin"],["lapine","la-pi-ne"],["imprimé","im-pri-mé"],["important","im-por-tant"],["simple","sim-ple"],["impossible","im-pos-si-ble"],["ceinture","cein-tu-re",["pintade","pin-ta-de"],["sincère","sin-cè-re"],["linge","lin-ge"],["invité","in-vi-té"],["institut","ins-ti-tut"],["intérieur","in-té-rieur"],["indice","in-di-ce"],["finir","fi-nir"],["cintre","cin-tre"],["insecte","in-sec-te"],["lingot","lin-got"]]]
  };
  const shortStories = {
    ou:{icon:"🐺",title:"Le loup et la roue",text:"Un loup trouve une roue près du moulin. Il pousse la roue jusqu’au vieux pont, puis il rejoint sa troupe.",questions:[{q:"Que trouve le loup ?",choices:["Une roue","Un ballon","Un chapeau"],answer:"Une roue"},{q:"Où pousse-t-il la roue ?",choices:["Près du marché","Jusqu’au vieux pont","Dans la maison"],answer:"Jusqu’au vieux pont"}]},
    oi:{icon:"🐦",title:"L’oiseau du roi",text:"Le roi voit un oiseau sur le toit. L’oiseau prend une noix, puis s’envole près des bois.",questions:[{q:"Que voit le roi ?",choices:["Un poisson","Un oiseau","Un mouton"],answer:"Un oiseau"},{q:"Que prend l’oiseau ?",choices:["Une noix","Une fleur","Une roue"],answer:"Une noix"}]},
    an:{icon:"🌳",title:"Dans le grand champ",text:"L’enfant marche dans un grand champ. Il chante avec sa tante et plante une graine près du banc.",questions:[{q:"Où marche l’enfant ?",choices:["Dans un grand champ","Dans la cuisine","Sur un bateau"],answer:"Dans un grand champ"},{q:"Que plante-t-il ?",choices:["Un arbre déjà grand","Une graine","Une lampe"],answer:"Une graine"}]},
    on:{icon:"🎈",title:"Le ballon de Simon",text:"Simon joue avec son ballon près de la maison. Le ballon tombe dans un carton, et Simon le retrouve avec son oncle.",questions:[{q:"Avec quoi joue Simon ?",choices:["Un ballon","Un livre","Un vélo"],answer:"Un ballon"},{q:"Où tombe le ballon ?",choices:["Dans un carton","Dans la rivière","Sur le toit"],answer:"Dans un carton"}]},
    ch:{icon:"🐴",title:"Le cheval de Charlie",text:"Charlie brosse son cheval blanc. Le cheval marche jusqu’au champ, puis boit près d’une petite chèvre.",questions:[{q:"Que brosse Charlie ?",choices:["Son cheval","Sa chaussure","Son chapeau"],answer:"Son cheval"},{q:"Où marche le cheval ?",choices:["Jusqu’au champ","Dans la classe","Au marché"],answer:"Jusqu’au champ"}]},
    in:{icon:"🐰",title:"Le lapin du jardin",text:"Le lapin sort le matin dans le jardin. Il voit un petit insecte près du sapin et rejoint son copain.",questions:[{q:"Quand le lapin sort-il ?",choices:["Le soir","Le matin","À minuit"],answer:"Le matin"},{q:"Que voit-il près du sapin ?",choices:["Un insecte","Un poisson","Un cheval"],answer:"Un insecte"}]}
  };
  const levelSelect = $("speechiLevel");
  const levels = {beginner:{label:"Débutant",wordCount:4,choiceCount:2},intermediate:{label:"Intermédiaire",wordCount:7,choiceCount:3},advanced:{label:"Confirmé",wordCount:14,choiceCount:4},complete:{label:"Banque complète — 50 mots",wordCount:50,choiceCount:4}};
  const currentLevel = () => levels[levelSelect.value] || levels.beginner;

  let state = {completed:[], scores:{}, tasks:{}, selected:[], writing:false, level:"beginner"};
  try { state = Object.assign(state, JSON.parse(localStorage.getItem(storageKey)) || {}); } catch (_) {}
  const sound = () => sounds.find(x => x.id === lessonSelect.value) || sounds[0];
  if (state.level && levelSelect) levelSelect.value = state.level;
  levelSelect.addEventListener("change",()=>{state.level=levelSelect.value;save();render();});
  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch (_) {}
    progressNode.textContent = "Sons maîtrisés : " + state.completed.length + " / " + sounds.length + " · Niveau : " + currentLevel().label + " · Réussites : " + Object.values(state.scores).reduce((a,b)=>a+b,0);
  }
  function say(value) {
    if (!("speechSynthesis" in window)) { feedback.textContent = "La lecture audio n’est pas disponible sur cet appareil."; return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(value); u.lang = "fr-FR"; u.rate = 0.82; speechSynthesis.speak(u);
  }
  function node(tag, cls, value) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (value !== undefined) el.textContent = value;
    return el;
  }
  function card(title, description) {
    const box = node("article","speechi-card");
    box.append(node("h4","",title));
    if (description) box.append(node("p","speechi-help",description));
    return box;
  }
  function record(ok, message, task) {
    feedback.textContent = message;
    feedback.className = ok ? "speechi-good" : "speechi-retry";
    if (ok) {
      const id = sound().id;
      state.scores[id] = (state.scores[id] || 0) + 1;
      if (task) {
        state.tasks[id] = state.tasks[id] || [];
        if (!state.tasks[id].includes(task)) state.tasks[id].push(task);
        const required = ["grapheme","phoneme","domino","vocabulary"];
        if (required.every(item => state.tasks[id].includes(item)) && !state.completed.includes(id)) state.completed.push(id);
      }
      save();
    }
  }
  function choiceButtons(parent, values, correct, prompt, task) {
    const choices = node("div","speechi-choices");
    values.forEach(value => {
      const b = node("button","speechi-choice",value); b.type="button";
      b.addEventListener("click",()=>record(value===correct,value===correct?"Bravo ! Bonne réponse.": "Essaie encore. Écoute et observe le mot.",task));
      choices.append(b);
    });
    parent.append(node("p","",prompt),choices);
  }
  function render() {
    feedback.textContent = ""; feedback.className = "";
    activity.replaceChildren();
    const s = sound();
    const intro = card("Je découvre " + s.label,"Écoute, observe les lettres et entraîne-toi avec quatre petits jeux.");
    const hero = node("div","speechi-hero");
    hero.append(node("strong","speechi-big",s.label));
    const listen = node("button","speechi-secondary","🔊 Écouter le son"); listen.type="button"; listen.addEventListener("click",()=>say(s.phoneme));
    hero.append(listen); intro.append(hero); activity.append(intro);

    const g = card("1. GraphoGame – J’associe le son et les lettres","Quel groupe de lettres écrit le son étudié ?");
    choiceButtons(g,s.graphemes.slice(0,currentLevel().choiceCount),s.answer,"Choisis la bonne graphie :","grapheme");
    activity.append(g);

    const graph = card("2. Graphonémo – J’entends le son dans un mot","Écoute chaque mot, puis indique s’il contient le son " + s.label + ".");
    s.soundWords.concat(s.otherWords).forEach(word=>{
      const row=node("div","speechi-word-row");
      const play=node("button","speechi-listen","🔊 "+word); play.type="button"; play.addEventListener("click",()=>say(word));
      const yes=node("button","speechi-mini","Oui"); yes.type="button";
      const no=node("button","speechi-mini speechi-muted","Non"); no.type="button";
      const contains=s.soundWords.includes(word);
      yes.addEventListener("click",()=>record(contains,contains?"Exact ! Le son est bien présent.":"Écoute encore le mot.","phoneme"));
      no.addEventListener("click",()=>record(!contains,!contains?"Exact ! Ce mot ne contient pas le son.":"Réécoute : le son est présent.","phoneme"));
      row.append(play,yes,no); graph.append(row);
    });
    activity.append(graph);

    const domino = card("3. Domino des mots – Je construis un mot","Appuie sur les syllabes dans le bon ordre pour former : "+s.target+".");
    const target=node("p","speechi-target", "Mot à construire : "+s.target.toUpperCase());
    const built=node("div","speechi-built","Tes syllabes apparaîtront ici.");
    const tiles=node("div","speechi-tiles");
    let picked=[];
    const expected=s.words.find(x=>x[0]===s.target)[1].split("-");
    s.syllables.forEach((part,i)=>{
      const b=node("button","speechi-tile",part); b.type="button";
      b.addEventListener("click",()=>{
        if (picked.length>=expected.length) return;
        picked.push(part); built.textContent=picked.join(" – ");
        b.disabled=true;
      });
      tiles.append(b);
    });
    const check=node("button","speechi-action","Vérifier"); check.type="button";
    check.addEventListener("click",()=>record(picked.join("-")===expected.join("-"),picked.join("-")===expected.join("-")?"Bravo ! Tu as assemblé le mot "+s.target+".":"Ce n’est pas encore le bon ordre. Tu peux recommencer."));
    const reset=node("button","speechi-secondary","Recommencer"); reset.type="button";
    reset.addEventListener("click",()=>{picked=[];built.textContent="Tes syllabes apparaîtront ici.";tiles.querySelectorAll("button").forEach(b=>b.disabled=false);});
    domino.append(target,tiles,built,check,reset); activity.append(domino);

    const wordCard=card("4. 1000 mots – Je lis et je mémorise","Lis les mots, écoute-les, puis observe leur découpage syllabique.");
    const completeWordList = s.words.concat(extraWords[s.id] || []);
    completeWordList.slice(0,currentLevel().wordCount).forEach(pair=>{
      const row=node("div","speechi-word-row");
      const label=node("div","speechi-word-label");
      label.append(node("strong","",pair[0]),node("span","",pair[1]));
      const b=node("button","speechi-secondary","🔊"); b.type="button"; b.setAttribute("aria-label","Écouter "+pair[0]); b.addEventListener("click",()=>say(pair[0]));
      row.append(label,b); wordCard.append(row);
    });
    activity.append(wordCard);

    const writing=card("5. J’écris – Je m’entraîne au geste","Trace la lettre ou le groupe de lettres avec ton doigt ou la souris. L’adulte peut montrer le modèle.");
    writing.append(node("p","speechi-target","Modèle à écrire : "+s.answer));
    const canvas=node("canvas","speechi-canvas"); canvas.width=900; canvas.height=250; canvas.setAttribute("aria-label","Zone pour tracer les lettres");
    const ctx=canvas.getContext("2d"); ctx.lineWidth=9; ctx.lineCap="round"; ctx.lineJoin="round"; ctx.strokeStyle="#174b78";
    ctx.fillStyle="#eaf3fb"; ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.strokeStyle="#c7d7e6"; ctx.setLineDash([10,12]); ctx.beginPath(); ctx.moveTo(20,125); ctx.lineTo(880,125); ctx.stroke(); ctx.setLineDash([]);
    let drawing=false;
    const point=e=>{const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height};};
    canvas.addEventListener("pointerdown",e=>{drawing=true;canvas.setPointerCapture(e.pointerId);const p=point(e);ctx.beginPath();ctx.moveTo(p.x,p.y);});
    canvas.addEventListener("pointermove",e=>{if(!drawing)return;const p=point(e);ctx.lineTo(p.x,p.y);ctx.stroke();});
    ["pointerup","pointercancel","lostpointercapture"].forEach(evt=>canvas.addEventListener(evt,()=>drawing=false));
    const clear=node("button","speechi-secondary","Effacer le tracé");clear.type="button";clear.addEventListener("click",()=>{ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle="#eaf3fb";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.strokeStyle="#c7d7e6";ctx.setLineDash([10,12]);ctx.beginPath();ctx.moveTo(20,125);ctx.lineTo(880,125);ctx.stroke();ctx.setLineDash([]);});
    writing.append(canvas,clear);activity.append(writing);

    const vocab=card("6. Petit défi vocabulaire","Lis l’indice et écris le mot en lettres majuscules.");
    const clue=s.id==="ou"?"Animal qui pond des œufs et caquette.":s.id==="oi"?"Animal qui vole et possède des plumes.":s.id==="an"?"La maman est aussi appelée ainsi par son enfant.":s.id==="on"?"On le lance ou on le frappe pour jouer.":s.id==="ch"?"Animal qui hennit et que l’on peut monter.":"Petit animal aux longues oreilles qui aime les carottes.";
    const answer=s.id==="ou"?"POULE":s.id==="oi"?"OISEAU":s.id==="an"?"MAMAN":s.id==="on"?"BALLON":s.id==="ch"?"CHEVAL":"LAPIN";
    vocab.append(node("p","speechi-clue",clue));
    const input=node("input","speechi-answer");input.type="text";input.autocomplete="off";input.placeholder="Écris ta réponse";
    const verify=node("button","speechi-action","Vérifier le mot");verify.type="button";verify.addEventListener("click",()=>record(input.value.trim().toLocaleUpperCase("fr-FR")===answer,input.value.trim().toLocaleUpperCase("fr-FR")===answer?"Bravo ! Tu as trouvé le mot.":"Relis l’indice et essaie encore."));
    vocab.append(input,verify);activity.append(vocab);

    const story=shortStories[s.id];
    const storyCard=card("7. Petite histoire — Je lis et je comprends", "Lis seul ou écoute l’histoire. Puis réponds aux deux questions.");
    const storyHero=node("div","speechi-story-hero");
    const picture=node("span","speechi-story-picture",story.icon);picture.setAttribute("role","img");picture.setAttribute("aria-label","Illustration symbolique : "+story.title);
    storyHero.append(picture,node("strong","",story.title));
    const storyText=node("p","speechi-story-text",story.text);
    const storyListen=node("button","speechi-secondary","🔊 Écouter l’histoire");storyListen.type="button";storyListen.addEventListener("click",()=>say(story.title+". "+story.text));
    storyCard.append(storyHero,storyText,storyListen);
    story.questions.forEach((question,index)=>choiceButtons(storyCard,question.choices,question.answer,(index+1)+". "+question.q));
    activity.append(storyCard);
    save();
  }
  Object.entries(levels).forEach(([id,item])=>{const o=node("option","",item.label);o.value=id;levelSelect.append(o);});
  sounds.forEach(s=>{const o=node("option","",s.label);o.value=s.id;lessonSelect.append(o);});
  lessonSelect.addEventListener("change",render);
  render();
})();