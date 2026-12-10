const cors = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
module.exports = async function handler(req,res) {
  Object.entries(cors).forEach(([k,v])=>res.setHeader(k,v));
  if(req.method==="OPTIONS") return res.status(204).end();
  if(req.method!=="POST") return res.status(405).json({error:"Méthode non autorisée."});
  const key=process.env.TEACHER_API_KEY, model=process.env.TEACHER_MODEL;
  if(!key||!model) return res.status(503).json({error:"Le serveur IA doit être configuré avec TEACHER_API_KEY et TEACHER_MODEL."});
  const base=(process.env.TEACHER_API_BASE_URL||"https://api.openai.com/v1").replace(/\/+$/,"");
  const body=req.body||{}, source=typeof body.text==="string"?body.text.trim().slice(0,16000):"";
  if(source.length<25) return res.status(400).json({error:"Le texte est trop court ou absent."});
  const week=Math.max(1,Math.min(52,Number(body.week)||1)), title=typeof body.title==="string"?body.title.slice(0,160):"";
  const system=[
    "Tu es un spécialiste de l'apprentissage initial de la lecture en français pour un enfant de 3e année primaire.",
    "Crée une fiche pédagogique progressive à partir du texte source fourni.",
    "RÈGLE ABSOLUE : conserve exactement le texte source dans originalText. N'ajoute aucun mot au texte et n'invente aucune information.",
    "Sélectionne exactement 40 mots parmi les plus difficiles du texte (ou tous les mots admissibles si le texte en contient moins de 40). Priorise les mots multisyllabiques, rares, avec graphies/sons complexes et groupes consonantiques. Évite les mots très courants et simples. Tous les mots doivent apparaître dans le texte source, en respectant les accents. Tous les mots sélectionnés doivent être présents dans le texte source, en respectant les accents.",
    "Pour chaque mot, donne syllables comme tableau de groupes orthographiques adaptés à l'apprentissage. Ne découpe pas les digrammes/trigrammes français qui représentent un son (ou, eau, ch, ph, gn, an, en, on, in, oi, etc.). Si le découpage est incertain, indique un seul groupe et signale l'incertitude dans reason. N'invente jamais une séparation sûre.",
    "Ajoute une phrase d'objectif, 3 à 5 phrases de lecture composées uniquement de mots et d'informations du texte source, 3 à 5 questions de compréhension avec réponses présentes dans le texte, et un programme d'entraînement sur 5 jours.",
    "Réponds uniquement en JSON valide, sans balises Markdown, avec les clés: week (number), title (string), objective (string), originalText (string), words (array of objects {word:string, syllables:string[], reason:string}), sentences (string[]), questions (array of {question:string,answer:string}), weekPlan (array of {day:string,activity:string}).",
    "N'utilise pas de tableau Markdown. Les syllabes sont une aide orthographique et doivent être relues par un enseignant."
  ].join("\n");
  try {
    const upstream=await fetch(base+"/chat/completions",{method:"POST",headers:{"Authorization":"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify({model,temperature:0.1,response_format:{type:"json_object"},messages:[{role:"system",content:system},{role:"user",content:"Semaine "+week+". Titre proposé : "+title+"\n\nTEXTE SOURCE À RESPECTER :\n"+source}],max_tokens:4500})});
    const result=await upstream.json().catch(()=>({}));
    if(!upstream.ok) return res.status(502).json({error:result.error?.message||"Le fournisseur IA a refusé la demande."});
    const content=result.choices?.[0]?.message?.content;
    if(typeof content!=="string") return res.status(502).json({error:"Réponse IA vide."});
    const parsed=JSON.parse(content);
    parsed.week=week; parsed.originalText=source;
    if(!Array.isArray(parsed.words)||!Array.isArray(parsed.sentences)||!Array.isArray(parsed.questions)||!Array.isArray(parsed.weekPlan)) return res.status(502).json({error:"La fiche générée ne respecte pas le format attendu."});
    const sourceWords=new Set((source.match(/[A-Za-zÀ-ÖØ-öø-ÿŒœÆæ]+(?:['’][A-Za-zÀ-ÖØ-öø-ÿŒœÆæ]+)?/g)||[]).map(x=>x.toLocaleLowerCase("fr")));
    parsed.words=parsed.words.filter(w=>w&&typeof w.word==="string"&&sourceWords.has(w.word.toLocaleLowerCase("fr"))&&Array.isArray(w.syllables)).slice(0,40);
    if(!parsed.words.length) return res.status(502).json({error:"Aucun mot de la fiche ne correspond exactement au texte fourni. Vérifiez le texte et réessayez."});
    return res.status(200).json(parsed);
  } catch(e) { return res.status(502).json({error:"Impossible de générer une fiche structurée. Réessayez avec un texte plus net."}); }
};