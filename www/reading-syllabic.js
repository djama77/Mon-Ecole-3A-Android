(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const root = $("syllabicReading");
  if (!root) return;

  // Parcours original : progression phonème/graphème → syllabe → mot → phrase → texte.
  // Les contenus sont rédigés pour Mon École 3A et ne reproduisent aucun manuel commercial.
  const lessons = [
    {title:"Je découvre les voyelles, m et l",focus:"a · i · o · u · é · m · l",goal:"Reconnaître les voyelles et fusionner les premiers sons avec m et l.",graphemes:["a","i","o","u","é","m","l"],syllables:["ma","mi","mo","mu","la","li","lo","lu"],words:["Mimi","Lili","ami"],phrases:["Lili a lu.","Mimi a lu."],story:"Lili a lu. Mimi a lu. Lili et Mimi sont amies.",question:"Qui a lu ?",choices:["Lili et Mimi","Sara","Le chat"],answer:"Lili et Mimi"},
    {title:"Je lis avec s et r",focus:"s · r",goal:"Lire les syllabes et les mots contenant s et r.",graphemes:["s","r","a","i","o","u","m","l"],syllables:["sa","si","so","su","ra","ri","ro","ru"],words:["Sara","Sami","rire","rue"],phrases:["Sara a ri.","Sami a ri."],story:"Sara a ri. Sami a ri. Sara et Sami sont amis.",question:"Qui a ri ?",choices:["Sara et Sami","Lola seule","Le chat"],answer:"Sara et Sami"},
    {title:"Je distingue s et r dans les mots",focus:"s · r",goal:"Entendre la différence entre les sons s et r et les retrouver dans des mots.",graphemes:["s","r","a","i","o","u","m","l"],syllables:["sa","si","so","su","ra","ri","ro","ru"],words:["Sara","Sami","rire","rue","rose","sac"],phrases:["Sara a un sac.","Sami rit."],story:"Sara a un sac. Sami rit. Sara et Sami sont amis.",question:"Que possède Sara ?",choices:["Un sac","Un vélo","Un ballon"],answer:"Un sac"},
    {title:"Je découvre f, v et t",focus:"f · v · t",goal:"Écouter, distinguer et lire de nouveaux sons.",graphemes:["f","v","t","a","i","o"],syllables:["fa","fi","fo","va","vi","vo","ta","ti","to"],words:["vélo","tapi","fil","vite"],phrases:["Ali va vite.","Le vélo file."],story:"Ali a un vélo. Il va vite. Sami le voit.",question:"Qu’a Ali ?",choices:["Un vélo","Un ballon","Un livre"],answer:"Un vélo"},
    {title:"Je lis avec p, n et d",focus:"p · n · d",goal:"Assembler les sons pour lire des syllabes et des mots courts.",graphemes:["p","n","d","a","i","o"],syllables:["pa","pi","po","na","ni","no","da","di","do"],words:["papa","dodo","papi","Nina"],phrases:["Nina a un ami.","Papa lit."],story:"Nina lit avec papa. Papi arrive. Nina sourit.",question:"Avec qui Nina lit-elle ?",choices:["Papa","Le voisin","Le chat"],answer:"Papa"},
    {title:"Je découvre les sons ou et ch",focus:"ou · ch",goal:"Reconnaître deux groupes de lettres qui produisent un son.",graphemes:["ou","ch","m","l","a","i"],syllables:["mou","lou","cha","chi","cho","chu"],words:["chou","chat","chute","mouche"],phrases:["Le chat joue.","Le chou est là."],story:"Le chat joue. Il voit une mouche. La mouche bouge.",question:"Que voit le chat ?",choices:["Une mouche","Un vélo","Une école"],answer:"Une mouche"},
    {title:"Je découvre le son [ɛ̃] : in, ain et ein",focus:"in · ain · ein",goal:"Reconnaître plusieurs écritures du son [ɛ̃] et les repérer dans les mots.",graphemes:["in","ain","ein"],syllables:["in","ain","ein"],words:["lapin","matin","pain","peinture"],phrases:["Le lapin court le matin.","Le lapin mange du pain."],story:"Le matin, un lapin sort du jardin. Il trouve du pain près de la maison.",question:"Quand le lapin sort-il ?",choices:["Le matin","Le soir","La nuit"],answer:"Le matin"},
    {title:"Je lis une petite histoire",focus:"Révision des sons étudiés",goal:"Lire un texte court, comprendre et raconter ce que j’ai lu.",graphemes:["m","l","s","r","f","v","ch","ou","an","on","in"],syllables:["ma","li","sa","ro","fi","vou","cha","man"],words:["ami","Sara","Sami","lapin","maison","chat"],phrases:["Sara lit avec Sami.","Le chat voit le lapin."],story:"Sara et Sami sont amis. Ils lisent dans la maison. Un chat voit un lapin. Les enfants sourient.",question:"Que font Sara et Sami ?",choices:["Ils lisent","Ils dorment","Ils nagent"],answer:"Ils lisent"}
  ];

  const storageKey = "mon-ecole-parcours-syllabique-v1";
  let state = {completed:[], attempts:{}};
  try { state = Object.assign(state, JSON.parse(localStorage.getItem(storageKey)) || {}); } catch (_) {}
  let index = 0;
  const lessonSelect = $("syllabicLesson");
  const content = $("syllabicContent");
  const progress = $("syllabicProgress");
  const feedback = $("syllabicFeedback");

  lessons.forEach((lesson,i) => {
    const option = document.createElement("option");
    option.value = String(i);
    option.textContent = "Étape " + (i+1) + " — " + lesson.title;
    lessonSelect.append(option);
  });

  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch (_) {}
    progress.textContent = "Étapes terminées : " + state.completed.length + " / " + lessons.length;
  }
  function speak(value) {
    if (!("speechSynthesis" in window)) {
      feedback.textContent = "La lecture audio n’est pas disponible sur cet appareil.";
      return;
    }
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(value);
    utterance.lang = "fr-FR";
    utterance.rate = 0.78;
    speechSynthesis.speak(utterance);
  }
  function makeCard(title,help,items) {
    const card = document.createElement("article");
    card.className = "syllabic-card";
    const heading = document.createElement("h4");
    heading.textContent = title;
    card.append(heading);
    if (help) {
      const note = document.createElement("p");
      note.className = "syllabic-help";
      note.textContent = help;
      card.append(note);
    }
    const list = document.createElement("div");
    list.className = "syllabic-items";
    items.forEach(item => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "syllabic-tile";
      button.textContent = item;
      button.setAttribute("aria-label","Écouter " + item);
      button.addEventListener("click",() => speak(item));
      list.append(button);
    });
    card.append(list);
    return card;
  }
  function render() {
    index = Number(lessonSelect.value) || 0;
    const lesson = lessons[index];
    feedback.textContent = "";
    content.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = "Étape " + (index+1) + " : " + lesson.title;
    content.append(heading);
    const objective = document.createElement("p");
    objective.innerHTML = "<strong>Mon objectif :</strong> ";
    objective.append(document.createTextNode(lesson.goal));
    content.append(objective);

    content.append(makeCard("1. J’écoute et je reconnais les sons", "L’adulte prononce chaque son. L’enfant écoute, regarde les lettres et répète.", lesson.graphemes));
    content.append(makeCard("2. Je lis les syllabes", "Je prononce les sons et je les assemble sans ajouter de voyelle.", lesson.syllables));
    content.append(makeCard("3. Je lis les mots", "Je lis lentement, puis je relis le mot entier.", lesson.words));
    content.append(makeCard("4. Je lis les phrases", "Je suis les mots avec le doigt et je respecte les espaces.", lesson.phrases));
    const story = document.createElement("article");
    story.className = "syllabic-card";
    const storyTitle = document.createElement("h4");
    storyTitle.textContent = "5. Ma petite histoire";
    const storyText = document.createElement("p");
    storyText.className = "syllabic-story";
    storyText.textContent = lesson.story;
    const storyAudio = document.createElement("button");
    storyAudio.type = "button";
    storyAudio.textContent = "🔊 Écouter l’histoire";
    storyAudio.addEventListener("click",() => speak(lesson.story));
    story.append(storyTitle,storyText,storyAudio);
    content.append(story);

    const quiz = document.createElement("article");
    quiz.className = "syllabic-card";
    const q = document.createElement("h4");
    q.textContent = "6. Je vérifie que j’ai compris";
    const question = document.createElement("p");
    question.textContent = lesson.question;
    const choices = document.createElement("div");
    choices.className = "syllabic-items";
    lesson.choices.forEach(choice => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "syllabic-choice";
      button.textContent = choice;
      button.addEventListener("click",() => {
        const good = choice === lesson.answer;
        state.attempts[index] = (state.attempts[index] || 0) + 1;
        feedback.textContent = good ? "Bravo ! Bonne réponse. Tu peux terminer cette étape." : "Essaie encore. L’adulte peut relire l’histoire avec toi.";
        feedback.className = good ? "syllabic-correct" : "syllabic-retry";
        save();
      });
      choices.append(button);
    });
    quiz.append(q,question,choices);
    content.append(quiz);

    const actions = document.createElement("div");
    actions.className = "syllabic-actions";
    const done = document.createElement("button");
    done.type = "button";
    done.textContent = state.completed.includes(index) ? "Étape terminée ✓" : "J’ai terminé cette étape";
    done.addEventListener("click",() => {
      if (!state.completed.includes(index)) state.completed.push(index);
      save();
      done.textContent = "Étape terminée ✓";
    });
    actions.append(done);
    if (index > 0) {
      const previous = document.createElement("button");
      previous.type = "button";
      previous.className = "syllabic-secondary";
      previous.textContent = "← Étape précédente";
      previous.addEventListener("click",() => { lessonSelect.value = String(index-1); render(); });
      actions.prepend(previous);
    }
    if (index < lessons.length-1) {
      const next = document.createElement("button");
      next.type = "button";
      next.className = "syllabic-secondary";
      next.textContent = "Étape suivante →";
      next.addEventListener("click",() => { lessonSelect.value = String(index+1); render(); });
      actions.append(next);
    }
    content.append(actions);
    save();
  }
  lessonSelect.addEventListener("change",render);
  render();
})();