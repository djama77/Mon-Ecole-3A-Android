(() => {
  const $ = id => document.getElementById(id);
  const image = $("readingAiImage"), textArea = $("readingAiText"), status = $("readingAiStatus"), ocrStatus = $("readingAiOcrStatus"), result = $("readingAiResult");
  if (!image || !textArea || !status || !result) return;
  let latestWorksheet = null;
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  async function readImage(file) {
    if (!file || !file.type.startsWith("image/")) return;
    $("readingAiPreview").src = URL.createObjectURL(file);
    $("readingAiPreview").hidden = false;
    ocrStatus.textContent = "Reconnaissance du texte sur la photo…";
    try {
      if (typeof window.recognizeTeacherImage !== "function") throw new Error("Le moteur OCR local est disponible dans l’application Android. Dans cette version web, collez le texte reconnu.");
      const dataUrl = await new Promise((resolve,reject) => { const r = new FileReader(); r.onload=()=>resolve(r.result); r.onerror=reject; r.readAsDataURL(file); });
      const recognized = await window.recognizeTeacherImage(dataUrl);
      if (!recognized || !recognized.trim()) throw new Error("Aucun texte lisible détecté. Essayez une photo plus nette.");
      textArea.value = recognized.trim();
      ocrStatus.textContent = "Texte extrait. Vérifiez les accents, les noms et la ponctuation avant de générer la fiche.";
    } catch (e) { ocrStatus.textContent = e.message; }
  }
  image.addEventListener("change", () => readImage(image.files && image.files[0]));
  textArea.addEventListener("paste", async event => {
    const item = [...(event.clipboardData?.items || [])].find(x => x.type.startsWith("image/"));
    if (!item) return;
    event.preventDefault();
    const file = item.getAsFile();
    if (file) await readImage(file);
  });
  function render(data) {
    latestWorksheet = data;
    const words = (data.words || []).map((w,i) => '<article class="read-auto-word"><span>'+(i+1)+'.</span><strong>'+esc((w.syllables||[]).join(" – "))+'</strong><p>'+esc(w.word)+'</p><small>'+esc(w.reason||"")+'</small><button type="button" data-audio="'+esc(w.word)+'">🔊 Écouter</button></article>').join("");
    const phrases = (data.sentences || []).map(s=>'<p class="read-lines">'+esc(s)+'</p>').join("");
    const qs = (data.questions || []).map((q,i)=>'<li><b>'+esc(q.question)+'</b><br><span>'+esc(q.answer)+'</span></li>').join("");
    const days = (data.weekPlan || []).map(d=>'<li><b>'+esc(d.day)+'</b> : '+esc(d.activity)+'</li>').join("");
    result.innerHTML = '<section class="read-auto-card" id="readingAiPrintable"><h2>Fiche de lecture — Semaine '+esc(data.week)+'</h2><h3>'+esc(data.title)+'</h3><p><b>Objectif :</b> '+esc(data.objective||"Lire progressivement les syllabes, les mots et les phrases.")+'</p><h3>1. Les mots à travailler ('+(data.words||[]).length+')</h3><div class="read-auto-words">'+words+'</div><h3>2. Je lis les phrases</h3>'+phrases+'<h3>3. Je comprends le texte</h3><ol>'+qs+'</ol><h3>4. Mon programme de la semaine</h3><ol>'+days+'</ol><h3>5. Le texte original</h3><p class="read-source-text">'+esc(data.originalText||"")+'</p><p class="muted">Fiche générée avec l’IA. Vérification du texte et du découpage syllabique par un adulte obligatoire.</p><label><input id="readingAiValidated" type="checkbox"> Fiche vérifiée et validée par l’adulte</label></section>';
    result.querySelectorAll("[data-audio]").forEach(b=>b.onclick=()=>{if("speechSynthesis" in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(b.dataset.audio);u.lang="fr-FR";u.rate=.75;speechSynthesis.speak(u);}});
  }
  $("readingAiGenerate").addEventListener("click", async () => {
    const source = textArea.value.trim();
    if (source.length < 25) { status.textContent = "Ajoutez un texte suffisamment complet, par photo ou copier-coller."; return; }
    status.textContent = "L’IA analyse le texte et prépare la fiche…"; result.innerHTML = "";
    const configured = $("readingAiEndpoint")?.value.trim();
    let endpoint = "";
    if (configured) {
      try {
        const base = new URL(configured);
        if (base.protocol !== "https:" && base.hostname !== "localhost" && base.hostname !== "127.0.0.1") throw new Error("Utilisez une adresse HTTPS pour le serveur IA.");
        endpoint = base.href.replace(/\\/$/, "").replace(/\\/api\\/(teacher|reading-worksheet)$/, "") + "/api/reading-worksheet";
      } catch (e) { status.textContent = e.message || "Adresse du serveur IA invalide."; return; }
    } else if (location.hostname !== "localhost" && location.hostname !== "127.0.0.1") {
      endpoint = location.origin + "/api/reading-worksheet";
    }
    if (!endpoint) { status.textContent = "Saisissez l’adresse HTTPS de votre serveur Vercel dans le champ « Adresse du serveur IA »."; return; }
    try {
      const response = await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:source,week:Number($("readingAiWeek").value)||1,title:$("readingAiTitle").value.trim()})});
      const data = await response.json().catch(()=>({}));
      if (!response.ok) throw new Error(data.error || "Erreur pendant la génération.");
      if (!Array.isArray(data.words) || !data.words.length) throw new Error("La fiche reçue est incomplète. Réessayez.");
      render(data); status.textContent = "Fiche créée. Vérifiez les mots, les syllabes et le texte avant de cocher la validation.";
    } catch(e) { status.textContent = "Génération impossible : "+e.message; }
  });
  $("readingAiPrint").addEventListener("click",()=>{if(!latestWorksheet){status.textContent="Créez d’abord une fiche.";return;}if(!$("readingAiValidated")?.checked){status.textContent="Cochez la validation adulte après vérification avant impression.";return;}window.print();});
})();