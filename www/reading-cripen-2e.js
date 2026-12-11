(() => {
  "use strict";
  const lessons = [
    ["M1","S1","Saluer, se présenter et prendre congé","[o] : o, au, eau",["moto","auto","bateau","chapeau"],"Bonjour, je m’appelle Ali. J’ai huit ans. Au revoir !","Ali présente son ami. Il dit bonjour, donne son prénom et son âge, puis prend congé.","Comment s’appelle le garçon ?",["Ali","Omar","Kada"],"Ali"],
    ["M1","S2","Présenter quelqu’un","[f] : f, ff, ph",["fée","photo","téléphone","farine"],"Voici ma sœur. Elle s’appelle Fatiha.","Fatiha présente son cousin à son amie. Elle dit son prénom et explique qui il est.","Qui Fatiha présente-t-elle ?",["Son cousin","Son maître","Son voisin"],"Son cousin"],
    ["M1","S3","Demander et donner des nouvelles","[ɛ] : è, ê, ai, ei",["mère","tête","lait","neige"],"Comment va ta mère ? Elle va très bien.","Aïcha rencontre son voisin. Elle lui demande des nouvelles de sa famille et écoute sa réponse.","Que demande Aïcha ?",["Des nouvelles","Un jouet","Un repas"],"Des nouvelles"],
    ["M1","S4","Nommer le métier d’un proche","[s] : s, ss, ç",["maçon","classe","garçon","poisson"],"Mon père est maçon. Il travaille avec soin.","Dans la famille de Sami, chacun a un métier. Sami explique le travail de son père et celui de sa tante.","Quel est le métier du père ?",["Maçon","Médecin","Jardinier"],"Maçon"],
    ["M1","S5","Décrire une personne","[k] : c, qu, k",["café","quatre","képi","coq"],"Kada a quatre petits livres.","Kada décrit son camarade : il parle de son visage, de ses cheveux et de ses vêtements.","Combien de livres Kada a-t-il ?",["Quatre","Deux","Six"],"Quatre"],
    ["M1","S6","Donner des informations sur quelqu’un","[e] : é, er, ez",["école","cahier","jouer","parlez"],"Vous pouvez écouter et répéter.","La nouvelle directrice arrive à l’école. Les élèves se présentent et lui parlent de leur classe.","Où arrive la directrice ?",["À l’école","Au marché","Au jardin"],"À l’école"],
    ["M1","S7","Exprimer un sentiment","[g] : g, gu",["gare","guitare","guide","vague"],"Je suis gai. Mon ami est fatigué.","Lili a perdu son ballon. Son frère la console et l’aide à le retrouver. Lili est rassurée.","Comment se sent Lili à la fin ?",["Rassurée","Fâchée","Malade"],"Rassurée"],
    ["M2","S1","Annoncer une action dans le futur","[d] : d ; [t] : t",["demain","date","train","tapis"],"Demain, nous visiterons l’école.","Les élèves préparent une sortie. Ils annoncent ce qu’ils vont faire demain et organisent leurs affaires.","Quand aura lieu la sortie ?",["Demain","Hier","La semaine passée"],"Demain"],
    ["M2","S2","Demander ou accorder une permission","[ɛ̃] : in, ain, ein",["lapin","matin","pain","peinture"],"Est-ce que je peux entrer ? Oui, entre.","Omar demande à sa mère la permission d’aller jouer. Elle lui répond et lui rappelle l’heure du retour.","Que demande Omar ?",["La permission de jouer","Du pain","Un livre"],"La permission de jouer"],
    ["M2","S3","Demander et indiquer un itinéraire","[v] : v ; révision [f]",["ville","vélo","avenue","fève"],"Pour aller au stade, avance tout droit.","Mina cherche le stade. Un passant lui indique le chemin, puis elle remercie le passant.","Que cherche Mina ?",["Le stade","La gare","La plage"],"Le stade"],
    ["M2","S4","Choisir un moyen de transport","[p] : p ; [b] : b",["bus","bateau","papa","piste"],"Je prends le bus pour aller en ville.","Deux amis comparent le bus et le bateau. Ils choisissent le moyen de transport adapté à leur trajet.","Quel transport prennent-ils pour aller en ville ?",["Le bus","Le train","Le vélo"],"Le bus"],
    ["M2","S5","Répartir les tâches et responsabilités","[y] : u ; [i] : i",["lune","usine","midi","minute"],"Tu ranges les livres et je nettoie la table.","À la maison, les enfants partagent les tâches. Chacun choisit un travail et aide la famille.","Que rangent les enfants ?",["Les livres","Les chaussures","Les jouets"],"Les livres"],
    ["M2","S6","Donner et comprendre des conseils","[ʃ] : ch ; révision [s]",["chemin","chou","chaise","sac"],"Il faut marcher doucement et regarder devant soi.","Le grand frère conseille à sa sœur de traverser prudemment et de respecter les consignes.","Quel conseil donne le grand frère ?",["Traverser prudemment","Courir sur la route","Jouer au milieu"],"Traverser prudemment"],
    ["M2","S7","Décrire des activités","[z] : s, z",["zèbre","maison","visite","rose"],"Les enfants visitent le zoo.","La classe observe les animaux du zoo. Les élèves décrivent ce que fait le zèbre et ce que mange la gazelle.","Où sont les enfants ?",["Au zoo","À la ferme","À l’école"],"Au zoo"],
    ["M2","S8","Expliquer quelque chose","[ø] : eu, œu",["jeu","heure","nœud","œuf"],"Je fais un nœud avec une corde.","Un enfant explique comment attacher une corde. Il montre les gestes lentement pour que son ami comprenne.","Que montre l’enfant ?",["À faire un nœud","À écrire une lettre","À planter un arbre"],"À faire un nœud"],
    ["M3","S1","Exprimer ses sensations","[œR] : eur, œur",["fleur","couleur","cœur","chaleur"],"J’ai chaud et j’ai soif.","Après une promenade, les enfants expriment ce qu’ils ressentent. Ils demandent de l’eau et se reposent à l’ombre.","De quoi les enfants ont-ils besoin ?",["D’eau","De cahiers","De jouets"],"D’eau"],
    ["M3","S2","Décrire le temps qu’il fait","[ɲ] : gn",["montagne","ligne","agneau","champignon"],"Aujourd’hui, il pleut sur la montagne.","Le matin, le ciel est gris. La pluie tombe, puis le soleil revient. Les enfants décrivent le temps.","Quel temps fait-il au début ?",["Il pleut","Il neige","Il fait très chaud"],"Il pleut"],
    ["M3","S3","Décrire et comparer des animaux","ar, ir, ur, or, er",["renard","tortue","fourmi","berger"],"La tortue marche moins vite que le lièvre.","Les enfants observent deux animaux. Ils décrivent leur taille, leur couleur et leur manière de se déplacer.","Quel animal marche lentement ?",["La tortue","Le cheval","Le zèbre"],"La tortue"],
    ["M3","S4","Nommer et décrire des plantes","[wɛ̃] : oin",["loin","besoin","soin","point"],"Le jardin est loin de la maison.","Une famille entretient son jardin. Elle arrose les plantes et enlève les mauvaises herbes avec soin.","Que fait la famille ?",["Elle entretient le jardin","Elle ferme l’école","Elle range le bus"],"Elle entretient le jardin"],
    ["M3","S5","Nommer et apprécier un paysage","[jɛ̃] : ien",["bien","chien","rien","gardien"],"Le paysage est très beau.","Les enfants découvrent un paysage de montagne. Ils décrivent les arbres, les rochers et le chemin.","Que découvrent les enfants ?",["Un paysage","Un magasin","Un bateau"],"Un paysage"],
    ["M3","S6","Agir pour protéger l’environnement","[je] : ier",["jardinier","papier","pommier","escalier"],"Le jardinier plante un arbre.","Les élèves organisent une journée citoyenne. Ils ramassent les déchets et plantent de jeunes arbres.","Que plantent les élèves ?",["De jeunes arbres","Des cahiers","Des pierres"],"De jeunes arbres"],
    ["M3","S7","Exprimer une interdiction et la justifier","[jɔ̃] : ion",["attention","récréation","protection","pollution"],"Il est interdit de jeter les déchets ici.","Au bord du chemin, un panneau demande de ne pas jeter les déchets. Les enfants expliquent pourquoi il faut garder le lieu propre.","Que ne faut-il pas faire ?",["Jeter les déchets","Planter un arbre","Arroser les fleurs"],"Jeter les déchets"],
    ["M3","S8","Exprimer un accord ou un désaccord","[ɥi] : ui",["nuit","fruit","pluie","huit"],"Je suis d’accord avec toi.","Deux amis discutent d’une activité. L’un propose de planter des fleurs ; l’autre accepte et explique son choix.","Que proposent les amis ?",["Planter des fleurs","Vendre des fruits","Peindre un mur"],"Planter des fleurs"],
    ["M4","S1","Raconter sa journée","[uR] : our ; [waR] : oir",["bonjour","soir","devoir","four"],"Le soir, je raconte ma journée.","Loula raconte sa journée : le matin à l’école, l’après-midi à la maison et le soir avec sa famille.","Quand Loula raconte-t-elle sa journée ?",["Le soir","À minuit","Hier matin"],"Le soir"],
    ["M4","S2","S’informer sur un événement festif","ac, as, al, os, es",["carnaval","masque","costume","fête"],"Quand aura lieu le carnaval ?","Les élèves préparent le carnaval. Ils demandent la date, choisissent les costumes et décorent la classe.","Que préparent les élèves ?",["Le carnaval","Un examen","Un voyage en bateau"],"Le carnaval"],
    ["M4","S3","Exprimer des actions simultanées","[j] : y ; [ij] : ill",["yeux","payer","fille","papillon"],"Pendant que maman cuisine, papa balaie.","À la maison, plusieurs personnes agissent en même temps. Les enfants racontent ce que chacun fait.","Que fait papa pendant que maman cuisine ?",["Il balaie","Il dort","Il lit"],"Il balaie"],
    ["M4","S4","Raconter un fait divers","groupes cr, dr, fr, gr, vr",["crabe","dragon","fraise","groupe"],"Un chien a traversé la rue.","Les habitants racontent un petit incident sans danger. Ils expliquent ce qui s’est passé et comment les adultes ont aidé.","Que racontent les habitants ?",["Un incident","Une recette","Une chanson"],"Un incident"],
    ["M4","S5","Rapporter les paroles d’une personne","groupes bl, cl, fl, gl, pl",["classe","fleur","pluie","glace"],"Il dit qu’il viendra demain.","Une élève rapporte à son amie le message de la maîtresse concernant le travail à terminer pour demain.","Que rapporte l’élève ?",["Un message","Un cadeau","Un repas"],"Un message"],
    ["M4","S6","Exprimer une relation de cause à effet","[aj] ail/aill ; [ɛj] eil/eill",["travail","soleil","oreille","taille"],"Il pleut, alors la cour est mouillée.","Après la pluie, les élèves observent la cour. Ils expliquent le lien entre la pluie et les flaques d’eau.","Pourquoi la cour est-elle mouillée ?",["Parce qu’il a plu","Parce qu’il fait nuit","Parce qu’il y a du vent"],"Parce qu’il a plu"],
    ["M4","S7","Raconter un souvenir vécu","[œj] euil/euill ; [uj] ouil/ouill",["écureuil","feuille","grenouille","citrouille"],"Je me souviens de notre promenade.","Un enfant raconte une promenade en famille. Il décrit ce qu’il a vu, les personnes présentes et ce qu’il a préféré.","Que raconte l’enfant ?",["Une promenade","Un match","Une leçon de calcul"],"Une promenade"]
  ];
  const root = document.getElementById("cripenFrench2e");
  if (!root) return;
  const $ = id => document.getElementById(id);
  const selector = $("cripen2eWeek");
  const content = $("cripen2eContent");
  const status = $("cripen2eStatus");
  const key = "mon-ecole-cripen-fr-2e-v1";
  let done = [];
  try { done = JSON.parse(localStorage.getItem(key) || "[]"); } catch (_) {}
  lessons.forEach((l,i) => {
    const o = document.createElement("option");
    o.value = String(i);
    o.textContent = l[0] + " · " + l[1] + " — " + l[2];
    selector.append(o);
  });
  const days = [
    ["DIMANCHE","J’écoute le son et je repère ses différentes écritures."],
    ["LUNDI","Je lis les syllabes, puis les mots. Je copie quelques mots."],
    ["MARDI","Je lis les phrases et je réponds à une question de compréhension."],
    ["MERCREDI","Je raconte avec mes mots et j’écris une phrase personnelle."],
    ["JEUDI","Je fais une petite dictée et je vérifie ce que j’ai appris."]
  ];
  function say(text) {
    if (!("speechSynthesis" in window)) { status.textContent = "Audio non disponible sur cet appareil."; return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = "fr-FR"; u.rate = 0.82; speechSynthesis.speak(u);
  }
  function card(title, items, audio=true) {
    const box = document.createElement("article"); box.className = "syllabic-card";
    const h = document.createElement("h4"); h.textContent = title; box.append(h);
    const list = document.createElement("div"); list.className = "syllabic-items";
    items.forEach(item => {
      const b = document.createElement("button"); b.type="button"; b.className="syllabic-tile"; b.textContent=item;
      if (audio) b.addEventListener("click", () => say(item));
      list.append(b);
    });
    box.append(list); return box;
  }
  function render() {
    const i = Number(selector.value) || 0, l = lessons[i];
    content.replaceChildren(); status.textContent = "Semaines terminées : " + done.length + " / " + lessons.length;
    const h = document.createElement("h3"); h.textContent = l[0] + " — " + l[1] + " : " + l[2]; content.append(h);
    const focus = document.createElement("p"); focus.innerHTML = "<strong>Son(s) de la semaine :</strong> "; focus.append(document.createTextNode(l[3])); content.append(focus);
    content.append(card("1. Je découvre les mots", l[4]));
    const phrase = document.createElement("article"); phrase.className="syllabic-card";
    const ph = document.createElement("h4"); ph.textContent="2. Je lis et j’écoute la phrase";
    const p = document.createElement("p"); p.className="syllabic-story"; p.textContent=l[5];
    const play = document.createElement("button"); play.type="button"; play.textContent="🔊 Écouter"; play.addEventListener("click",()=>say(l[5]));
    phrase.append(ph,p,play); content.append(phrase);
    const story = document.createElement("article"); story.className="syllabic-card";
    const sh = document.createElement("h4"); sh.textContent="3. Je comprends une petite histoire originale";
    const st = document.createElement("p"); st.className="syllabic-story"; st.textContent=l[6];
    const sb = document.createElement("button"); sb.type="button"; sb.textContent="🔊 Écouter l’histoire"; sb.addEventListener("click",()=>say(l[6]));
    story.append(sh,st,sb); content.append(story);
    const quiz = document.createElement("article"); quiz.className="syllabic-card";
    const qh = document.createElement("h4"); qh.textContent="4. Je vérifie ma compréhension";
    const q = document.createElement("p"); q.textContent=l[7]; quiz.append(qh,q);
    const choices = document.createElement("div"); choices.className="syllabic-items";
    l[8].forEach(c => { const b=document.createElement("button"); b.type="button"; b.className="syllabic-choice"; b.textContent=c; b.addEventListener("click",()=>{const ok=c===l[9]; status.textContent=ok?"Bravo, bonne réponse !":"Essaie encore : relis l’histoire et cherche l’indice."; status.className=ok?"syllabic-correct":"syllabic-retry";}); choices.append(b); });
    quiz.append(choices); content.append(quiz);
    const plan = document.createElement("article"); plan.className="syllabic-card";
    const dh=document.createElement("h4"); dh.textContent="5. Mon programme de la semaine"; plan.append(dh);
    days.forEach(d=>{const p=document.createElement("p");p.textContent=d[0]+" : "+d[1];plan.append(p);});
    const oral=document.createElement("p"); oral.textContent="Expression orale : "+l[2]+". L’enfant invente une réponse ou un exemple avec l’adulte.";plan.append(oral);
    const write=document.createElement("p");write.textContent="Écriture : copie la phrase, puis invente une nouvelle phrase avec un mot de la semaine.";plan.append(write);
    content.append(plan);
    const actions=document.createElement("div");actions.className="syllabic-actions";
    const doneBtn=document.createElement("button");doneBtn.type="button";doneBtn.textContent=done.includes(i)?"Semaine validée ✓":"Valider la semaine";
    doneBtn.addEventListener("click",()=>{if(!done.includes(i))done.push(i);localStorage.setItem(key,JSON.stringify(done));doneBtn.textContent="Semaine validée ✓";status.textContent="Semaines terminées : "+done.length+" / "+lessons.length;});
    actions.append(doneBtn);content.append(actions);
  }
  selector.addEventListener("change",render); render();
})();