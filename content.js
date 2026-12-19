/* =========================================================
   PETRUS EN 19 JOURS — CONTENU
   Tout le contenu pédagogique est ici. Modifiable sur GitHub.
   Règle : chaque fait porte une source (s). "ANA" = analyse,
   c'est-à-dire une interprétation, pas un fait.
   Cartes QCM : la PREMIÈRE option (o[0]) est la bonne réponse
   (l'ordre est mélangé à l'affichage).
   ========================================================= */

window.CONTENT = {

meetingDate: "2027-01-08",
startDate: "2026-12-20",

/* ---------------- SOURCES ---------------- */
sources: {
  WFR:  { t: "Wikipédia FR — « Petrus (vin) »", u: "https://fr.wikipedia.org/wiki/P%C3%A9trus_(vin)" },
  WEN:  { t: "Wikipédia EN — « Petrus »", u: "https://en.wikipedia.org/wiki/Ch%C3%A2teau_P%C3%A9trus" },
  SOT:  { t: "Sotheby's — What Makes Petrus One of the Best Wines in the World? (oct. 2024)", u: "https://www.sothebys.com/en/articles/what-makes-petrus-one-of-the-best-wines-in-the-world" },
  BLP:  { t: "Blancpain, Lettres du Brassus n°14 — « Petrus » (J. S. Kingston, ~2013)", u: "https://lettresdubrassus.blancpain.com/en/issue-14/petrus" },
  OPT:  { t: "L'Optimum — « Petrus, un coup de maître marketing » (janv. 2016)", u: "https://www.loptimum.fr/gout-du-jour/petrus-coup-de-maitre-marketing" },
  INAO: { t: "INAO — appellation Pomerol", u: "https://www.inao.gouv.fr/" },
  WPOM: { t: "Wikipédia EN — « Pomerol AOC »", u: "https://en.wikipedia.org/wiki/Pomerol_AOC" },
  DEC18:{ t: "Decanter, sept. 2018 — cession de 20 % (cité par Wikipédia)", u: "https://en.wikipedia.org/wiki/Ch%C3%A2teau_P%C3%A9trus" },
  DECD: { t: "Decanter — « Petrus plans distribution change »", u: "https://www.decanter.com/wine-news/petrus-plans-major-distribution-change-19519" },
  DRB:  { t: "The Drinks Business (sept. 2017) — Petrus, nouveau distributeur", u: "https://www.thedrinksbusiness.com/2017/09/petrus-gets-new-distributor-in-south-africa/" },
  DECSP:{ t: "Decanter (mai 2021) — Petrus 2000 vieilli dans l'espace, vente Christie's", u: "https://www.decanter.com/wine-news/petrus-space-wine-christies-sale-457513/" },
  HAC:  { t: "Guide Hachette des Vins — fiche Petrus", u: "https://www.hachette-vins.com/guide-vins/producteurs/17860/petrus/" },
  CHM:  { t: "Wikipédia EN — « Christian Moueix »", u: "https://en.wikipedia.org/wiki/Christian_Moueix" },
  PET:  { t: "petrus.com — site officiel (page « identifier votre bouteille »)", u: "https://www.petrus.com/fr/" },
  KAP:  { t: "J.-N. Kapferer & V. Bastien, The Luxury Strategy (2009)", u: "" },
  VEB:  { t: "T. Veblen, Théorie de la classe de loisir (1899)", u: "" },
  BAR:  { t: "J. Barney, « Firm Resources and Sustained Competitive Advantage » (1991)", u: "" },
  GEN:  { t: "Base œnologique standard (manuels de dégustation et de vinification)", u: "" },
  ANA:  { t: "Analyse — interprétation proposée, pas un fait établi", u: "" }
},

/* ---------------- CARTE SYSTÈME ---------------- */
/* x,y dans un repère 360 x 640 (portrait téléphone) */
nodes: [
  { id:"terroir",   label:"Argile bleue\n(la Boutonnière)", x:70,  y:70,  g:"terre",
    def:"Butte d'argile bleue riche en fer, au point haut du plateau de Pomerol. 11,4 ha.",
    biz:"Un actif impossible à copier : ni l'argent ni la technique ne recréent cette butte. En stratégie, c'est une ressource « VRIN » (de valeur, rare, inimitable, non substituable — Barney). C'est la racine de tout le système." },
  { id:"merlot",    label:"100 % Merlot", x:200, y:60, g:"terre",
    def:"Un seul cépage depuis 2010, des vignes de plus de 40 ans en moyenne.",
    biz:"La simplicité comme signature : là où Bordeaux assemble, Petrus est mono-cépage. Une identité lisible — une seule histoire à raconter." },
  { id:"millesime", label:"Millésime\n(météo de l'année)", x:300, y:140, g:"terre",
    def:"La qualité varie selon l'année ; certains millésimes n'existent pas (1956, 1965, 1991).",
    biz:"L'aléa crée la rareté dans la rareté : les grandes années deviennent des « éditions limitées » naturelles qui alimentent le marché secondaire." },
  { id:"selection", label:"Tri sévère\n(pas de second vin)", x:90, y:180, g:"terre",
    def:"Tri des baies, lots écartés du grand vin ; aucun second vin sous la marque.",
    biz:"Refuser une extension de gamme protège la marque : aucune bouteille « Petrus » ne peut décevoir. C'est un coût assumé (volume sacrifié) pour un bénéfice de marque." },
  { id:"rarete",    label:"Rareté\n(~30 000 bt/an)", x:200, y:250, g:"marche",
    def:"Environ 30 000 bouteilles par an. Le vignoble ne peut pas s'agrandir.",
    biz:"Une offre fixe : quand la demande monte, seul le prix peut bouger. C'est le cœur de l'anti-loi « ne répondez pas à la hausse de la demande » (Kapferer)." },
  { id:"qualite",   label:"Qualité perçue\n(critiques, notes)", x:305, y:250, g:"marque",
    def:"Neuf millésimes notés 100/100 par Robert Parker (dont 1961, 1989, 1990, 2000, 2009, 2010).",
    biz:"La validation externe (critiques, ventes aux enchères) remplace le classement officiel que Pomerol n'a pas." },
  { id:"recit",     label:"Récit & mythe", x:70, y:330, g:"marque",
    def:"Mme Loubat, le mariage de la princesse Elizabeth (1947), Le Pavillon à New York, les Kennedy, saint Pierre sur l'étiquette.",
    biz:"Le luxe vend une histoire avant un produit. Petrus a des « héros » (Loubat, Moueix, Berrouet) et des scènes mémorables — la matière première du bouche-à-oreille." },
  { id:"discretion",label:"Discrétion\n(ni pub, ni château)", x:80, y:440, g:"marque",
    def:"Pas de château, pas de classement, peu ou pas de publicité (L'Optimum, 2016).",
    biz:"L'absence comme signal : ne rien montrer crée le désir et laisse les clients raconter la marque. Le silence est un choix de positionnement." },
  { id:"prestige",  label:"Prestige", x:200, y:360, g:"marque",
    def:"Statut de mythe, souvent cité parmi les vins les plus chers du monde.",
    biz:"L'actif central de la marque. Il se nourrit de la rareté, du récit et de la qualité, et il se dégrade si la marque paraît accessible ou spéculative." },
  { id:"demande",   label:"Demande des\ncollectionneurs", x:305, y:380, g:"marche",
    def:"Des acheteurs qui se battent pour figurer sur la liste d'allocation (L'Optimum, 2016).",
    biz:"Une demande portée par le statut : c'est un bien de Veblen — le prix élevé fait partie de l'attrait." },
  { id:"prix",      label:"Prix\n(sortie & secondaire)", x:300, y:500, g:"marche",
    def:"Prix de sortie 2010 : 690 € HT ; 2012 : 390 € HT (L'Optimum). Moyenne ~4 100 $ la bouteille (Wine-Searcher, 2024).",
    biz:"Le prix varie selon le millésime : la maison ajuste au lieu de maximiser. Le marché secondaire capte le reste de la valeur." },
  { id:"allocation",label:"Allocation\n& distribution", x:190, y:470, g:"marche",
    def:"Clés Distribution (créée en 2013-2014) distribue Petrus dans le monde ; liste de bénéficiaires.",
    biz:"Contrôler qui achète, c'est contrôler la marque : « rendre l'achat difficile » (Kapferer). L'allocation récompense la fidélité des revendeurs." },
  { id:"revendeurs",label:"Marge partagée\n(revendeurs)", x:190, y:570, g:"marche",
    def:"« Ne pas capter la totalité de la marge » pour que les revendeurs profitent aussi du succès (O. Berrouet, L'Optimum 2016).",
    biz:"Une stratégie d'écosystème : des partenaires qui gagnent bien deviennent les ambassadeurs de la marque. Une décision de long terme contre le gain immédiat." },
  { id:"famille",   label:"Famille Moueix\n& temps long", x:70, y:560, g:"gouv",
    def:"Propriétaire depuis les années 1960 ; Jean Moueix dirige depuis 2014 ; Olivier Berrouet au chai depuis 2008.",
    biz:"La gouvernance familiale permet des choix « anti-trimestriels » : pas de second vin, marge partagée, discrétion. Le temps long est l'avantage." },
  { id:"capital",   label:"Actionnaire\nextérieur (20 %)", x:70, y:630, g:"gouv",
    def:"En 2018, Alejandro Santo Domingo acquiert 20 % ; la famille Moueix garde 80 %.",
    biz:"Une valorisation de marché révélée (environ 1 Md€ selon la presse) sans perte de contrôle. Ouvrir le capital sans ouvrir la gouvernance." },
  { id:"climat",    label:"Changement\nclimatique", x:300, y:40, g:"risque",
    def:"Risque général pour Bordeaux : maturités plus précoces, degrés plus élevés.",
    biz:"Une boucle qui freine : l'actif central (le terroir) dépend d'un climat qui change. Question à poser plutôt qu'à affirmer." },
  { id:"contrefacon",label:"Contrefaçon\n& spéculation", x:300, y:600, g:"risque",
    def:"Le site officiel propose d'identifier une bouteille ; les grands vins sont ciblés par la fraude.",
    biz:"Le revers du prestige : plus le prix monte, plus la fraude paie, et plus les bouteilles s'achètent pour revendre plutôt que pour boire. Cela menace la confiance, donc le prestige." }
],

/* liens : from → to, signe (+ : varie dans le même sens, − : sens opposé) */
links: [
  ["terroir","qualite","+"], ["terroir","rarete","+"], ["merlot","qualite","+"],
  ["millesime","qualite","+"], ["millesime","rarete","+"], ["selection","qualite","+"],
  ["selection","rarete","+"], ["rarete","prix","+"], ["rarete","prestige","+"],
  ["qualite","prestige","+"], ["recit","prestige","+"], ["discretion","prestige","+"],
  ["prestige","demande","+"], ["demande","prix","+"], ["prix","prestige","+"],
  ["allocation","rarete","+"], ["revendeurs","allocation","+"], ["allocation","demande","+"],
  ["famille","selection","+"], ["famille","revendeurs","+"], ["famille","discretion","+"],
  ["capital","famille","+"], ["climat","millesime","−"], ["prix","contrefacon","+"],
  ["contrefacon","prestige","−"]
],

loops: [
  { id:"R1", type:"R", name:"La spirale du prestige",
    path:["rarete","prix","prestige","demande","prix"],
    edges:[["rarete","prix"],["prix","prestige"],["prestige","demande"],["demande","prix"]],
    txt:"Rareté → prix élevé → prestige → demande → prix encore plus élevé. Une boucle qui s'auto-renforce (bien de Veblen). C'est le moteur économique de Petrus." },
  { id:"R2", type:"R", name:"Le cercle des partenaires",
    path:["famille","revendeurs","allocation","demande"],
    edges:[["famille","revendeurs"],["revendeurs","allocation"],["allocation","demande"]],
    txt:"La famille laisse de la marge aux revendeurs → ils sont fidèles et motivés → l'allocation va aux meilleurs clients → la demande reste qualifiée et forte. L'écosystème travaille pour la marque." },
  { id:"B1", type:"B", name:"Le plafond physique",
    path:["terroir","rarete"],
    edges:[["terroir","rarete"],["allocation","rarete"]],
    txt:"11,4 ha, un seul terroir : le volume ne peut pas suivre la demande. Cette contrainte freine la croissance… et c'est précisément ce qui protège la marque. La contrainte devient une stratégie." },
  { id:"B2", type:"B", name:"Le revers spéculatif",
    path:["prix","contrefacon","prestige"],
    edges:[["prix","contrefacon"],["contrefacon","prestige"]],
    txt:"Plus le prix monte, plus la contrefaçon et la spéculation paient. Bouteilles revendues plutôt que bues, faux en circulation : la confiance s'érode, et avec elle le prestige. Une boucle qui freine la spirale R1." },
  { id:"B3", type:"B", name:"Le climat",
    path:["climat","millesime","qualite"],
    edges:[["climat","millesime"],["millesime","qualite"]],
    txt:"Le réchauffement modifie les maturités. L'actif central (terroir + Merlot) dépend d'un équilibre climatique qui bouge. Une vraie question stratégique à poser à ton interlocuteur." }
],

/* ---------------- PROGRAMME (19 jours) ---------------- */
/* phase : 0 diagnostic, 1 fondations, 2 Petrus, 3 luxe & business, 4 répétition */
lessons: [

/* ===== J1 — 20 déc ===== */
{ id:"L00", day:"2026-12-20", phase:0, min:8, title:"Le paradoxe Petrus",
  hook:"11,4 hectares. Pas de château, pas de classement, pas de second vin, presque pas de publicité. Et pourtant, l'un des vins les plus chers du monde. Comment ?",
  nodes:["prestige","rarete","discretion"],
  blocks:[
    { k:"fait", s:"WFR", h:"Ce que tu vas comprendre", p:"Petrus est un vin rouge de Pomerol, sur la rive droite de Bordeaux. Le domaine fait 11,4 ha et produit environ 30 000 bouteilles par an." },
    { k:"fait", s:"WEN,WFR,INAO", h:"Ce qui manque à Petrus", p:"Pas de second vin. Pas de bâtiment « château ». Pomerol n'a aucun classement officiel. Petrus n'a donc aucun des signaux habituels du prestige bordelais." },
    { k:"analyse", s:"ANA", h:"Le fil rouge", p:"Ce parcours suit une question : comment l'absence de signaux classiques peut-elle fabriquer du prestige ? La réponse est un système de causes qui se renforcent. Tu le verras se construire, nœud après nœud, sur la carte." },
    { k:"conseil", s:"ANA", h:"La méthode (10 min/jour)", p:"Chaque jour : des révisions courtes (ta mémoire se renforce quand tu dois retrouver une réponse), une mini-leçon, puis tu relies cette leçon à la carte. Avant chaque réponse, dis si tu es sûr : l'app vérifie si ton intuition est fiable. Aujourd'hui, un pré-test : tu vas te tromper, et c'est voulu — se tromper avant d'apprendre aide à mieux retenir ensuite." }
  ],
  cards:[
    { id:"c001", q:"Dans quelle appellation se trouve Petrus ?", o:["Pomerol","Saint-Émilion","Pauillac","Margaux"], x:"Petrus est à Pomerol, sur la rive droite (Libournais).", n:"terroir", s:"WFR" },
    { id:"c002", q:"Environ combien de bouteilles Petrus produit-il par an ?", o:["30 000","3 000","300 000","1 million"], x:"Environ 30 000 bouteilles, soit environ 2 500 caisses de 12.", n:"rarete", s:"WFR" },
    { id:"c003", q:"Combien de seconds vins Petrus produit-il ?", o:["Aucun","Un","Deux","Un par décennie"], x:"Aucun second vin : les lots écartés ne sont pas vendus sous la marque.", n:"selection", s:"SOT" }
  ]
},

/* ===== J2 — 21 déc ===== */
{ id:"L01", day:"2026-12-21", phase:1, min:8, title:"Du raisin au vin",
  hook:"Avant de parler mythe, le geste. Six étapes séparent la grappe de la bouteille.",
  nodes:["selection"],
  blocks:[
    { k:"fait", s:"GEN", h:"1. Vendange et tri", p:"On cueille le raisin, puis on trie pour écarter ce qui est abîmé ou pas assez mûr. Plus le tri est sévère, moins il reste de volume, et meilleur est le vin." },
    { k:"fait", s:"GEN", h:"2. Fermentation alcoolique", p:"Des levures transforment le sucre du raisin en alcool (et en gaz carbonique)." },
    { k:"fait", s:"GEN", h:"3. Macération", p:"Pour un vin rouge, le jus reste en contact avec les peaux (les pellicules). C'est d'elles que viennent la couleur et les tanins." },
    { k:"fait", s:"GEN", h:"4. Écoulage et pressurage", p:"Le vin qui coule seul s'appelle le « vin de goutte ». Celui qu'on obtient en pressant les peaux s'appelle le « vin de presse »." },
    { k:"fait", s:"GEN", h:"5. Fermentation malolactique", p:"Elle transforme l'acide malique (vif) en acide lactique (plus doux). Le vin devient plus souple." },
    { k:"fait", s:"GEN", h:"6. Élevage, assemblage, mise en bouteille", p:"L'élevage est la période de repos du vin, en cuve ou en barrique de chêne, avant la mise en bouteille. Une barrique neuve apporte davantage de goût boisé." }
  ],
  cards:[
    { id:"c010", q:"D'où vient la couleur d'un vin rouge ?", o:["Des peaux du raisin","De la pulpe","De la barrique","Des levures"], x:"La couleur et les tanins viennent des peaux (pellicules), pendant la macération.", n:"selection", s:"GEN" },
    { id:"c011", q:"Que font les levures pendant la fermentation alcoolique ?", o:["Elles transforment le sucre en alcool","Elles ajoutent de la couleur","Elles retirent les tanins","Elles filtrent le vin"], x:"Sucre → alcool + gaz carbonique.", n:"selection", s:"GEN" },
    { id:"c012", q:"Qu'apporte la fermentation malolactique ?", o:["Elle assouplit l'acidité","Elle augmente l'alcool","Elle donne la couleur","Elle ajoute des bulles"], x:"L'acide malique (vif) devient acide lactique (plus doux).", n:"selection", s:"GEN" },
    { id:"c013", t:"r", q:"Quelle différence entre « vin de goutte » et « vin de presse » ?", a:"Le vin de goutte coule seul de la cuve ; le vin de presse est obtenu en pressant les peaux.", n:"selection", s:"GEN" },
    { id:"c014", q:"Comment appelle-t-on la période de repos du vin en cuve ou en barrique avant la mise en bouteille ?", o:["L'élevage","Le débourbage","La vendange","Le collage"], x:"L'élevage. Chez Petrus, il dure 12 à 16 mois en barriques.", n:"selection", s:"WFR" }
  ]
},

/* ===== J3 — 22 déc ===== */
{ id:"L02", day:"2026-12-22", phase:1, min:8, title:"Déguster : les mots justes",
  hook:"Pas besoin d'être sommelier. Six mots suffisent pour parler d'un vin sans faire semblant.",
  nodes:["qualite","merlot"],
  blocks:[
    { k:"fait", s:"GEN", h:"Les trois temps", p:"On regarde la robe (couleur), on sent (le nez), puis on goûte (la bouche)." },
    { k:"fait", s:"GEN", h:"Les tanins", p:"Ils assèchent la bouche et donnent la structure. Ils viennent des peaux, des pépins et du bois. Des tanins fins et serrés se disent « soyeux » ou « veloutés »." },
    { k:"fait", s:"GEN", h:"L'acidité et le corps", p:"L'acidité donne la fraîcheur : elle fait saliver. Le corps, c'est la sensation de poids et d'ampleur en bouche." },
    { k:"fait", s:"GEN", h:"La longueur", p:"C'est le temps pendant lequel les arômes persistent après avoir avalé. Elle se mesure en caudalies : une caudalie = une seconde. Une grande longueur est un signe de grand vin." },
    { k:"fait", s:"GEN", h:"Les arômes primaires, secondaires et tertiaires", p:"Primaires : ceux du raisin (fruits). Secondaires : ceux de la fermentation. Tertiaires : ceux du vieillissement (sous-bois, truffe, cuir, épices)." },
    { k:"fait", s:"SOT", h:"Le Merlot de Petrus", p:"Selon Sotheby's, l'argile bleue donne des raisins parmi les plus tanniques de Pomerol, avec pourtant l'une des textures les plus douces." },
    { k:"conseil", s:"ANA", h:"À dire si on te sert un grand vin", p:"Mieux vaut une observation honnête qu'un adjectif récité. Par exemple : « Ce qui me frappe, c'est la longueur. » Ou : « La texture est très douce pour un vin aussi structuré. »" }
  ],
  cards:[
    { id:"c020", q:"Que mesure une « caudalie » ?", o:["Une seconde de persistance aromatique","Un degré d'alcool","Un gramme de sucre","Un an de garde"], x:"La longueur se compte en caudalies : 1 caudalie = 1 seconde.", n:"qualite", s:"GEN" },
    { id:"c021", q:"Quelle sensation donnent les tanins ?", o:["Ils assèchent la bouche et structurent le vin","Ils font saliver","Ils sucrent le vin","Ils pétillent"], x:"Assèchement, structure. C'est l'acidité qui fait saliver.", n:"qualite", s:"GEN" },
    { id:"c022", q:"Des arômes de sous-bois, de truffe ou de cuir sont des arômes…", o:["tertiaires (vieillissement)","primaires (raisin)","secondaires (fermentation)","défectueux"], x:"Tertiaires : ils naissent avec le temps, en bouteille.", n:"qualite", s:"GEN" },
    { id:"c023", q:"Selon Sotheby's, quel paradoxe l'argile bleue donne-t-elle au Merlot de Petrus ?", o:["Des tanins parmi les plus élevés de Pomerol, avec une texture très douce","Beaucoup d'alcool mais peu de couleur","Une acidité très forte et aucun tanin","Un vin léger qui vieillit vite"], x:"Puissance et douceur à la fois : c'est la signature citée par Sotheby's (2024).", n:"terroir", s:"SOT" }
  ]
},

/* ===== J4 — 23 déc ===== */
{ id:"L03", day:"2026-12-23", phase:1, min:8, title:"Bordeaux : deux rives",
  hook:"Deux fleuves, deux sols, deux cépages. Comprendre la carte de Bordeaux, c'est comprendre pourquoi Petrus est du Merlot.",
  nodes:["terroir","merlot"],
  blocks:[
    { k:"fait", s:"GEN", h:"La géographie", p:"La Garonne et la Dordogne se rejoignent pour former l'estuaire de la Gironde." },
    { k:"fait", s:"GEN", h:"La rive gauche", p:"Le Médoc et les Graves. Des sols de graves (galets et graviers) qui conviennent au Cabernet Sauvignon. Exemples : Pauillac, Margaux." },
    { k:"fait", s:"GEN", h:"La rive droite (le Libournais)", p:"Saint-Émilion et Pomerol, autour de la ville de Libourne. Plus d'argile et de calcaire : c'est le terrain du Merlot, et souvent du Cabernet franc." },
    { k:"fait", s:"GEN", h:"L'assemblage", p:"La plupart des vins de Bordeaux sont des assemblages de plusieurs cépages. Petrus fait exception : 100 % Merlot depuis 2010." },
    { k:"fait", s:"BLP", h:"Libourne, ville de négoce", p:"Jean-Pierre Moueix a fondé sa maison de négoce à Libourne à partir de 1937. Le négoce de la rive droite s'est structuré là." }
  ],
  cards:[
    { id:"c030", q:"Quel cépage domine sur la rive droite de Bordeaux ?", o:["Merlot","Cabernet Sauvignon","Pinot noir","Syrah"], x:"Rive droite : Merlot sur argile et calcaire. Rive gauche : Cabernet Sauvignon sur graves.", n:"merlot", s:"GEN" },
    { id:"c031", q:"Quelles appellations forment le cœur de la rive droite ?", o:["Saint-Émilion et Pomerol","Pauillac et Margaux","Sauternes et Graves","Chablis et Beaune"], x:"Le Libournais, autour de Libourne.", n:"terroir", s:"GEN" },
    { id:"c032", q:"Quels fleuves forment la Gironde ?", o:["La Garonne et la Dordogne","La Loire et le Lot","Le Rhône et la Saône","La Seine et l'Yonne"], x:"Garonne et Dordogne → estuaire de la Gironde.", n:"terroir", s:"GEN" },
    { id:"c033", q:"Dans quelle ville Jean-Pierre Moueix a-t-il fondé sa maison de négoce ?", o:["Libourne","Bordeaux","Pauillac","Paris"], x:"À Libourne, à partir de 1937 (Blancpain).", n:"famille", s:"BLP" }
  ]
},

/* ===== J5 — 24 déc ===== */
{ id:"L04", day:"2026-12-24", phase:1, min:9, title:"Les classements (et pourquoi Petrus n'en a pas)",
  hook:"Le monde du vin adore les hiérarchies. Les plus grands, eux, commencent à s'en passer.",
  nodes:["qualite","prestige","discretion"],
  blocks:[
    { k:"fait", s:"GEN", h:"1855", p:"Le classement de 1855 a été établi pour l'Exposition universelle de Paris, à partir des prix de vente. Il couvre les rouges du Médoc et un vin des Graves, Haut-Brion. Les premiers crus rouges : Lafite, Latour, Margaux, Haut-Brion, et Mouton depuis 1973." },
    { k:"fait", s:"WPOM", h:"Et la rive droite ?", p:"Elle est absente de 1855. À l'époque, ses vins se vendaient nettement moins cher." },
    { k:"fait", s:"WEN", h:"1878 : la première reconnaissance", p:"Petrus gagne une médaille d'or à l'Exposition universelle de 1878. Son prix atteint alors celui d'un second cru du Médoc : c'est le premier Pomerol à y parvenir." },
    { k:"fait", s:"INAO", h:"Pomerol : aucun classement", p:"Selon l'INAO, Pomerol est l'une des appellations les plus prestigieuses au monde, et pourtant ses crus n'ont jamais été classés." },
    { k:"fait", s:"GEN", h:"Saint-Émilion : les grands s'en vont", p:"Saint-Émilion a son propre classement, révisé régulièrement. En 2021, Cheval Blanc et Ausone ont annoncé leur retrait ; Angélus a suivi en 2022." },
    { k:"analyse", s:"ANA", h:"Lecture business", p:"Quand la marque est assez forte, le label officiel n'apporte plus rien. Il peut même devenir une contrainte. Petrus montre depuis longtemps ce que Saint-Émilion découvre : le prestige peut venir uniquement de la réputation." }
  ],
  cards:[
    { id:"c040", q:"Le classement de 1855 portait sur quels vins rouges ?", o:["Le Médoc (et Haut-Brion, des Graves)","Pomerol et Saint-Émilion","Toute la France","La Bourgogne"], x:"Médoc + Haut-Brion. La rive droite en était absente.", n:"qualite", s:"GEN" },
    { id:"c041", q:"Quel est le classement officiel des crus de Pomerol ?", o:["Il n'y en a pas","1855","Le classement de 1955","Le classement de l'INAO de 1936"], x:"Aucun classement : l'INAO le souligne.", n:"discretion", s:"INAO" },
    { id:"c042", q:"Qu'obtient Petrus à l'Exposition universelle de 1878 ?", o:["Une médaille d'or, et un prix de second cru du Médoc","Le titre de premier cru","Rien, il est refusé","Une interdiction d'export"], x:"Médaille d'or : le premier Pomerol à atteindre le prix d'un second cru du Médoc.", n:"recit", s:"WEN" },
    { id:"c043", q:"Quels grands vins de Saint-Émilion ont quitté le classement en 2021-2022 ?", o:["Cheval Blanc, Ausone, Angélus","Lafite, Latour, Margaux","Petrus, Le Pin, Lafleur","Yquem, Climens, Suduiraut"], x:"Cheval Blanc et Ausone (2021), puis Angélus (2022) : la marque suffit.", n:"prestige", s:"GEN" }
  ]
},

/* ===== J6 — 25 déc ===== */
{ id:"L05", day:"2026-12-25", phase:1, min:7, title:"Pomerol, une petite appellation",
  hook:"Joyeux Noël 🍷 Une leçon courte. Pomerol tient en quelques chiffres et quelques noms voisins.",
  nodes:["terroir","rarete"],
  blocks:[
    { k:"fait", s:"WPOM", h:"Les chiffres", p:"L'appellation a été créée par décret le 8 décembre 1936. Elle couvre environ 800 ha, sur les communes de Pomerol et de Libourne. On n'y produit que du vin rouge." },
    { k:"fait", s:"SOT", h:"Le plateau", p:"Petrus est au point haut du plateau de Pomerol, à environ 40 m d'altitude, ce qui favorise le drainage naturel (Sotheby's)." },
    { k:"fait", s:"WEN,CHM", h:"Quelques voisins à connaître", p:"Vieux Château Certan : il était classé devant Petrus en 1868 dans le guide Cocks & Féret. Trotanoy et La Fleur-Pétrus : propriétés de la branche Christian Moueix (Établissements Jean-Pierre Moueix). Le Pin et Lafleur : d'autres grands noms de l'appellation." },
    { k:"analyse", s:"ANA", h:"Pourquoi c'est utile", p:"Citer un voisin à bon escient montre que tu connais le contexte, pas seulement la star." }
  ],
  cards:[
    { id:"c050", q:"En quelle année l'appellation Pomerol a-t-elle été créée ?", o:["1936","1855","1878","1964"], x:"Décret du 8 décembre 1936.", n:"terroir", s:"WPOM" },
    { id:"c051", q:"Quelle est la surface approximative de l'appellation Pomerol ?", o:["Environ 800 ha","Environ 80 ha","Environ 8 000 ha","Environ 80 000 ha"], x:"Environ 800 ha. Petrus en représente environ 1,4 %.", n:"rarete", s:"WPOM" },
    { id:"c052", q:"À quelle altitude se trouve Petrus, point haut du plateau de Pomerol ?", o:["Environ 40 m","Environ 400 m","Environ 4 m","Environ 1 000 m"], x:"Environ 40 m, ce qui favorise le drainage (Sotheby's).", n:"terroir", s:"SOT" },
    { id:"c053", q:"Quelles propriétés de Pomerol appartiennent à la branche Christian Moueix ?", o:["Trotanoy et La Fleur-Pétrus","Le Pin et Lafleur","Cheval Blanc et Ausone","Lafite et Latour"], x:"Trotanoy et La Fleur-Pétrus (Établissements Jean-Pierre Moueix).", n:"famille", s:"CHM" }
  ]
},

/* ===== J7 — 26 déc ===== */
{ id:"L06", day:"2026-12-26", phase:2, min:9, title:"Le terroir : « C'est la butte »",
  hook:"Interrogé sur le secret de Petrus, Olivier Berrouet répond en trois mots : « It's the hill » (Blancpain). Voici pourquoi.",
  nodes:["terroir","merlot"],
  blocks:[
    { k:"fait", s:"WFR", h:"La Boutonnière", p:"Le vignoble de 11,4 ha occupe une butte appelée « la Boutonnière ». Wikipédia EN la décrit comme un îlot d'environ 20 ha." },
    { k:"fait", s:"WFR,SOT", h:"L'argile bleue", p:"Le sol est une argile bleue très riche en fer, bien plus que chez les voisins. Elle retient l'eau, ce qui régule l'alimentation de la vigne. Sotheby's décrit 60 à 80 cm de terre sombre au-dessus d'un sous-sol bleu et dense." },
    { k:"fait", s:"BLP", h:"Une exception géologique", p:"Les graves déposées autour il y a environ un million d'années n'ont pas recouvert cette butte. L'argile y affleure donc, à la surface. Elle limite la vigueur de la vigne et apporte de la minéralité." },
    { k:"fait", s:"WFR", h:"La vigne", p:"100 % Merlot depuis fin 2010 (avec des traces de Cabernet franc avant). Les vignes ont plus de 40 ans en moyenne et sont plantées à environ 6 000 pieds par hectare." },
    { k:"analyse", s:"BAR", h:"Lecture business : l'actif VRIN", p:"En stratégie, une ressource durable est « VRIN » : de valeur, rare, inimitable, non substituable (Barney, 1991). La butte coche les quatre cases. C'est la racine du système : tout le reste (rareté, prix, prestige) en découle." }
  ],
  cards:[
    { id:"c060", q:"Comment s'appelle la butte sur laquelle se trouve Petrus ?", o:["La Boutonnière","La Croupe","Le Tertre","La Motte"], x:"« La Boutonnière » (Wikipédia).", n:"terroir", s:"WFR" },
    { id:"c061", q:"Quelle est la surface du vignoble de Petrus ?", o:["11,4 ha","1,4 ha","114 ha","40 ha"], x:"11,4 ha.", n:"rarete", s:"WFR" },
    { id:"c062", q:"Qu'est-ce qui distingue l'argile de Petrus de celle des voisins ?", o:["Elle est bleue et très riche en fer","Elle est blanche et calcaire","Elle est sableuse","Elle est volcanique"], x:"Argile bleue, bien plus riche en fer que dans les propriétés voisines.", n:"terroir", s:"WFR" },
    { id:"c063", q:"Depuis quand le vignoble de Petrus est-il 100 % Merlot ?", o:["Depuis 2010","Depuis 1855","Depuis 1945","Depuis 1990"], x:"Depuis fin 2010 selon Wikipédia ; auparavant, il y avait des traces de Cabernet franc.", n:"merlot", s:"WFR" },
    { id:"c064", q:"Pourquoi l'argile affleure-t-elle à la surface à Petrus ?", o:["Les graves déposées autour n'ont pas recouvert la butte","Elle a été apportée par camion","À cause d'un volcan","À cause de l'érosion due aux vignes"], x:"Les graves (il y a environ un million d'années) ont épargné la butte (Blancpain).", n:"terroir", s:"BLP" },
    { id:"c065", t:"r", q:"Explique en une phrase pourquoi le terroir est un actif « VRIN ».", a:"De valeur (il fait la qualité), rare (une seule butte), inimitable (aucune technique ne la recrée), non substituable (aucun autre lieu ne la remplace).", n:"terroir", s:"BAR" }
  ]
},

/* ===== J8 — 27 déc ===== */
{ id:"L07", day:"2026-12-27", phase:2, min:9, title:"L'histoire (1) : Madame Loubat",
  hook:"Une hôtelière de Libourne a fait d'un bon Pomerol un mythe. Voici les scènes à retenir.",
  nodes:["recit"],
  blocks:[
    { k:"fait", s:"WEN", h:"Les Arnaud", p:"La famille Arnaud possède le domaine pendant tout le XIXe siècle. Certains millésimes sont alors étiquetés « Petrus-Arnaud ». En 1868, le guide Cocks & Féret place Petrus derrière Vieux Château Certan." },
    { k:"fait", s:"WFR", h:"Madame Edmond Loubat", p:"Hôtelière à Libourne, elle achète des parts à partir de 1925 et devient seule propriétaire en 1945." },
    { k:"fait", s:"BLP", h:"1947 : Londres", p:"Elle offre deux magnums au lord-maire de Londres pour le mariage de la princesse Elizabeth, et elle est invitée au dîner de gala." },
    { k:"fait", s:"WEN", h:"1956 : le gel", p:"Après le terrible gel de 1956, Mme Loubat choisit le « recépage » : tailler les ceps au ras du sol plutôt que replanter. Les vieilles racines sont sauvées, au prix de deux récoltes perdues. Le millésime 1956 n'existe pas." },
    { k:"fait", s:"WFR", h:"Le nom", p:"Il n'y a pas de château : le domaine porte le nom du lieu-dit. Sur l'étiquette, saint Pierre (« Petrus » en latin) tient les clés du paradis. Le nom officiel est aujourd'hui « Petrus », sans « Château »." },
    { k:"analyse", s:"ANA", h:"Lecture business", p:"Mme Loubat fait trois gestes de marque : elle place le vin auprès de l'élite (Londres, 1947), elle fait un choix patrimonial de long terme (le recépage) et elle garde un nom sobre. Fondatrice, récit, rareté : la grammaire du luxe était là avant le mot." }
  ],
  cards:[
    { id:"c070", q:"Quel était le métier de Madame Edmond Loubat ?", o:["Hôtelière à Libourne","Négociante à Bordeaux","Banquière à Paris","Œnologue"], x:"Hôtelière à Libourne (propriétaire de l'Hôtel Loubat).", n:"recit", s:"WFR" },
    { id:"c071", q:"En quelle année Mme Loubat devient-elle seule propriétaire de Petrus ?", o:["1945","1925","1961","1969"], x:"Elle achète des parts à partir de 1925 ; seule propriétaire en 1945.", n:"recit", s:"WFR" },
    { id:"c072", q:"Que fait Mme Loubat en 1947 ?", o:["Elle offre deux magnums au lord-maire de Londres pour le mariage de la princesse Elizabeth","Elle vend Petrus aux Moueix","Elle crée l'appellation Pomerol","Elle plante du Cabernet"], x:"Deux magnums offerts au lord-maire de Londres ; elle est invitée au dîner de gala.", n:"recit", s:"BLP" },
    { id:"c073", q:"Après le gel de 1956, quelle décision Mme Loubat prend-elle ?", o:["Le recépage : couper les ceps au ras du sol pour garder les racines","Tout arracher et replanter","Vendre le domaine","Planter du Cabernet Sauvignon"], x:"Le recépage préserve les vieilles souches ; deux récoltes sont perdues.", n:"famille", s:"WEN" },
    { id:"c074", q:"Que représente l'étiquette de Petrus ?", o:["Saint Pierre tenant les clés du paradis","Un château","Une grappe dorée","Le blason des Moueix"], x:"Saint Pierre (« Petrus » en latin) et ses clés.", n:"recit", s:"WFR" },
    { id:"c075", q:"Quel millésime n'existe pas à cause du gel ?", o:["1956","1961","1947","1982"], x:"1956 (et aussi, sans Petrus, 1965 et 1991).", n:"millesime", s:"WFR" }
  ]
},

/* ===== J9 — 28 déc ===== */
{ id:"L08", day:"2026-12-28", phase:2, min:9, title:"L'histoire (2) : l'ère Moueix",
  hook:"Un négociant de Libourne, un restaurant new-yorkais, et deux familles liées pour un demi-siècle.",
  nodes:["famille","recit","allocation"],
  blocks:[
    { k:"fait", s:"WEN,WFR", h:"L'exclusivité", p:"Juste après la guerre (1945 selon Wikipédia EN, 1947 selon Wikipédia FR), le négociant Jean-Pierre Moueix obtient l'exclusivité de la vente de Petrus." },
    { k:"fait", s:"BLP", h:"New York", p:"Moueix convainc Henri Soulé, patron du restaurant Le Pavillon à New York, de promouvoir Petrus. Le vin devient un favori des Kennedy et d'Aristote Onassis." },
    { k:"fait", s:"WEN,BLP", h:"La succession Loubat", p:"Mme Loubat meurt en 1961. Elle lègue le domaine à sa nièce et à son neveu (Lily Lacoste-Loubat et M. Lignac), plus une part à Jean-Pierre Moueix. En 1964, Moueix rachète les parts Lignac. Selon Blancpain, la famille Moueix devient pleinement propriétaire en 1969." },
    { k:"fait", s:"WEN", h:"Les Berrouet", p:"En 1964, l'œnologue Jean-Claude Berrouet rejoint Petrus (Émile Peynaud y était auparavant consultant). Il y signe 45 millésimes avant de passer la main à son fils Olivier en 2008." },
    { k:"fait", s:"WEN", h:"L'agrandissement", p:"En 1969-1970 (selon les sources), environ 5 ha achetés au voisin Château Gazin font passer Petrus d'environ 7 ha à 11,4 ha. C'est la taille actuelle." },
    { k:"analyse", s:"ANA", h:"Lecture business", p:"Le partenariat Moueix commence par la distribution avant de devenir une propriété. Le contrôle du canal de vente a précédé le contrôle de l'actif. Les Moueix (propriété, commerce) et les Berrouet (vin) forment depuis 1964 un tandem stable." }
  ],
  cards:[
    { id:"c080", q:"Quel rôle obtient Jean-Pierre Moueix juste après la guerre ?", o:["L'exclusivité de la vente de Petrus","Le poste de maître de chai","La propriété totale","La présidence de l'INAO"], x:"L'exclusivité commerciale (1945 ou 1947 selon les sources).", n:"allocation", s:"WEN" },
    { id:"c081", q:"Quel restaurant new-yorkais a fait connaître Petrus aux États-Unis ?", o:["Le Pavillon (Henri Soulé)","Le Bernardin","Delmonico's","Le Cirque"], x:"Le Pavillon, d'Henri Soulé ; Petrus devient un favori des Kennedy.", n:"recit", s:"BLP" },
    { id:"c082", q:"Quand Jean-Claude Berrouet rejoint-il Petrus ?", o:["1964","1945","1982","2008"], x:"1964 ; 45 millésimes, puis son fils Olivier à partir de 2008.", n:"famille", s:"WEN" },
    { id:"c083", q:"D'où viennent les hectares ajoutés en 1969-1970 ?", o:["Du voisin Château Gazin","De Saint-Émilion","De Trotanoy","De Lalande-de-Pomerol"], x:"Environ 5 ha achetés à Gazin : de 7 ha à 11,4 ha.", n:"terroir", s:"WEN" },
    { id:"c084", q:"En 1961, à qui Mme Loubat lègue-t-elle le domaine ?", o:["À sa nièce et à son neveu, plus une part à J.-P. Moueix","Uniquement à J.-P. Moueix","À l'État","À la famille Arnaud"], x:"Lily Lacoste-Loubat et M. Lignac, plus une part à Moueix, qui rachète les parts Lignac en 1964.", n:"famille", s:"WEN" }
  ]
},

/* ===== J10 — 29 déc ===== */
{ id:"L09", day:"2026-12-29", phase:2, min:9, title:"Petrus aujourd'hui : qui fait quoi",
  hook:"Le jour J, tu dois connaître les noms par cœur. Quatre personnes, deux branches, un actionnaire.",
  nodes:["famille","capital"],
  blocks:[
    { k:"fait", s:"WEN", h:"Jean-François Moueix", p:"Fils de Jean-Pierre (qui meurt en 2003), il est le propriétaire de Petrus et dirige le Groupe Duclot. Wikipédia FR date sa propriété de 2001." },
    { k:"fait", s:"WFR", h:"Jean Moueix", p:"Fils de Jean-François, né en 1986 (L'Optimum), il assure la direction générale de Petrus depuis 2014." },
    { k:"fait", s:"WEN", h:"Olivier Berrouet", p:"Il dirige le vignoble et la vinification depuis le millésime 2008, à la suite de son père Jean-Claude." },
    { k:"fait", s:"CHM", h:"Christian Moueix (l'autre branche)", p:"Frère de Jean-François, il préside les Établissements Jean-Pierre Moueix depuis 1991 (Trotanoy, La Fleur-Pétrus, Dominus dans la Napa Valley). Selon Wikipédia FR, il a dirigé Petrus jusqu'en 2008." },
    { k:"fait", s:"DEC18,WFR", h:"2018 : un actionnaire extérieur", p:"En septembre 2018, Alejandro Santo Domingo, milliardaire américano-colombien, acquiert 20 % de Petrus. La famille Moueix garde 80 %. La presse (Les Echos) a rapporté une valorisation d'environ 1 milliard d'euros." },
    { k:"fait", s:"HAC", h:"2014 : un chai refait", p:"Le Guide Hachette mentionne un chai refait à neuf et très sobre, signé de l'architecte Jean-Pierre Errath, inauguré en 2014." },
    { k:"conseil", s:"ANA", h:"Attention", p:"Ces informations datent de sources publiques (la plus récente consultée date de 2024). Ton interlocuteur connaît la réalité du moment : vérifie avec tact (« J'ai lu que… c'est toujours le cas ? »)." }
  ],
  cards:[
    { id:"c090", q:"Qui assure la direction générale de Petrus depuis 2014 ?", o:["Jean Moueix","Christian Moueix","Olivier Berrouet","Alejandro Santo Domingo"], x:"Jean Moueix, fils de Jean-François.", n:"famille", s:"WFR" },
    { id:"c091", q:"Qui dirige le vignoble et la vinification depuis 2008 ?", o:["Olivier Berrouet","Jean-Claude Berrouet","Jean Moueix","Émile Peynaud"], x:"Olivier Berrouet, fils de Jean-Claude.", n:"famille", s:"WEN" },
    { id:"c092", q:"Quelle part de Petrus Alejandro Santo Domingo a-t-il achetée en 2018 ?", o:["20 %","51 %","5 %","100 %"], x:"20 % ; la famille Moueix garde 80 %.", n:"capital", s:"DEC18" },
    { id:"c093", q:"Quel groupe dirige Jean-François Moueix ?", o:["Groupe Duclot","Établissements Jean-Pierre Moueix","LVMH","Castel"], x:"Duclot. Les Établissements Jean-Pierre Moueix relèvent de Christian.", n:"famille", s:"WEN" },
    { id:"c094", q:"Quelle propriété californienne appartient à Christian Moueix ?", o:["Dominus","Opus One","Screaming Eagle","Harlan Estate"], x:"Dominus Estate (Napa Valley).", n:"famille", s:"CHM" },
    { id:"c095", t:"r", q:"Résume la gouvernance de Petrus en une phrase.", a:"Propriété de Jean-François Moueix (80 % famille, 20 % Santo Domingo depuis 2018), direction générale par Jean Moueix depuis 2014, vin par Olivier Berrouet depuis 2008.", n:"famille", s:"WFR" }
  ]
},

/* ===== J11 — 30 déc ===== */
{ id:"L10", day:"2026-12-30", phase:2, min:8, title:"Au chai : la rigueur",
  hook:"Ce qui se passe entre la vigne et la bouteille, et ce qui n'en sort jamais.",
  nodes:["selection","rarete","qualite"],
  blocks:[
    { k:"fait", s:"WEN", h:"La vendange", p:"Elle se fait à la main, en deux à trois jours." },
    { k:"fait", s:"BLP", h:"Le tri", p:"Tri optique des baies (« berry scan »). Selon Blancpain, jusqu'à 50 % de la récolte peut être écartée du grand vin." },
    { k:"fait", s:"WFR", h:"La vinification", p:"Fermentation en cuves de béton (ciment), par lots. Élevage de 12 à 16 mois en barriques de chêne, dont la moitié sont neuves." },
    { k:"fait", s:"SOT", h:"Pas de second vin", p:"Seuls les meilleurs raisins vont dans le grand vin, soit environ 2 500 caisses par an. Les lots écartés ne portent jamais la marque Petrus." },
    { k:"fait", s:"BLP", h:"La philosophie", p:"Une intervention minimale : en 2003, année de canicule, l'équipe « a laissé faire ». La lutte contre les insectes se fait par confusion sexuelle. L'équipe raisonne sur un horizon de 20 ans (Blancpain)." },
    { k:"analyse", s:"KAP", h:"Lecture business", p:"Pas de second vin, c'est l'inverse d'une extension de gamme. La plupart des grands crus de Bordeaux ont un second vin pour rentabiliser. Petrus sacrifie du volume pour qu'aucune bouteille à son nom ne soit moyenne. C'est une protection de marque, au prix d'un coût d'opportunité." }
  ],
  cards:[
    { id:"c100", q:"Dans quel type de cuves fermente Petrus ?", o:["Béton (ciment)","Inox uniquement","Amphores","Bois de châtaignier"], x:"Cuves en béton (Wikipédia FR).", n:"selection", s:"WFR" },
    { id:"c101", q:"Combien de temps dure l'élevage en barriques ?", o:["12 à 16 mois","3 mois","5 ans","Aucun élevage"], x:"12 à 16 mois, dans des barriques dont la moitié sont neuves.", n:"selection", s:"WFR" },
    { id:"c102", q:"Selon Blancpain, quelle part de la récolte peut être écartée du grand vin ?", o:["Jusqu'à 50 %","Jamais plus de 1 %","Exactement 10 %","Toute la récolte"], x:"Jusqu'à 50 %, grâce au tri optique des baies.", n:"selection", s:"BLP" },
    { id:"c103", q:"Combien de jours dure la vendange à Petrus ?", o:["Deux à trois jours","Un mois","Une semaine","Une demi-journée"], x:"Vendange manuelle en deux à trois jours.", n:"selection", s:"WEN" },
    { id:"c104", t:"r", q:"Pourquoi l'absence de second vin est-elle un choix stratégique ?", a:"Elle sacrifie du volume (un coût d'opportunité) pour qu'aucune bouteille Petrus ne soit moyenne. Elle protège la marque et renforce la rareté.", n:"selection", s:"ANA" }
  ]
},

/* ===== J12 — 31 déc ===== */
{ id:"L11", day:"2026-12-31", phase:2, min:9, title:"Les millésimes à connaître",
  hook:"Pour le réveillon : les années qui comptent, celles qui manquent… et une bouteille partie dans l'espace.",
  nodes:["millesime","qualite","recit"],
  blocks:[
    { k:"fait", s:"WFR", h:"Les grands millésimes", p:"1929, 1945, 1947, 1961, 1964, 1982, 1989, 1990, 2000, 2005, 2009, 2010." },
    { k:"fait", s:"WFR", h:"Les 100/100 de Robert Parker", p:"1921, 1929, 1947, 1961, 1989, 1990, 2000, 2009, 2010." },
    { k:"fait", s:"WFR", h:"Les absents", p:"1956, 1965 et 1991 n'existent pas. 1963, 1968, 1977 et 1984 existent en toute petite quantité." },
    { k:"fait", s:"WEN", h:"1945, le départ", p:"Selon David Peppercorn (cité par Wikipédia EN), le « grand âge » de Petrus commence avec le millésime 1945." },
    { k:"fait", s:"DECSP", h:"Petrus 2000 dans l'espace", p:"Douze bouteilles de Petrus 2000 sont envoyées en novembre 2019 vers la Station spatiale internationale, pour une expérience de la start-up Space Cargo Unlimited. Elles reviennent en janvier 2021, après environ 14 mois. En 2021, Christie's propose une bouteille en vente privée, estimée autour d'un million de dollars." },
    { k:"conseil", s:"ANA", h:"Sois honnête", p:"Tu n'as sans doute pas goûté ces vins. Dis-le simplement, puis pose une question. Par exemple : « Je n'ai jamais eu la chance d'en goûter. Qu'est-ce qui distingue, pour toi, un 1989 d'un 1990 ? »" }
  ],
  cards:[
    { id:"c110", q:"Lequel de ces millésimes Petrus N'EXISTE PAS ?", o:["1991","1990","1989","2000"], x:"1956, 1965 et 1991 n'existent pas.", n:"millesime", s:"WFR" },
    { id:"c111", q:"Quel millésime de Petrus a séjourné environ 14 mois dans la Station spatiale internationale ?", o:["2000","1961","2010","1982"], x:"Petrus 2000 : douze bouteilles, de 2019 à 2021 (Space Cargo Unlimited).", n:"recit", s:"DECSP" },
    { id:"c112", q:"Lequel de ces millésimes a obtenu 100/100 de Robert Parker ?", o:["1961","1956","1991","1965"], x:"Les 100/100 incluent 1921, 1929, 1947, 1961, 1989, 1990, 2000, 2009 et 2010.", n:"qualite", s:"WFR" },
    { id:"c113", q:"Selon David Peppercorn, quel millésime ouvre le « grand âge » de Petrus ?", o:["1945","1878","1982","2000"], x:"1945, l'année où commence aussi l'exclusivité Moueix (selon Wikipédia EN).", n:"millesime", s:"WEN" },
    { id:"c114", q:"Quel est le premier millésime vinifié par Olivier Berrouet ?", o:["2008","2010","2000","1964"], x:"2008, à la suite de son père Jean-Claude (45 millésimes).", n:"famille", s:"WFR" }
  ]
},

/* ===== J13 — 1er janv ===== */
{ id:"L12", day:"2027-01-01", phase:3, min:9, title:"Comment se vend un grand vin",
  hook:"Bonne année ! On passe au business. Trois acteurs et un calendrier : la mécanique bordelaise.",
  nodes:["allocation","prix","demande"],
  blocks:[
    { k:"fait", s:"GEN", h:"La Place de Bordeaux", p:"Les propriétés vendent à des négociants, souvent par l'intermédiaire de courtiers. Les négociants distribuent ensuite dans le monde entier. Trois acteurs : propriété, courtier, négociant." },
    { k:"fait", s:"GEN", h:"Le primeur", p:"Le vin est vendu au printemps qui suit la vendange, alors qu'il est encore en barrique. Il est livré environ deux ans plus tard. Pour la propriété, c'est de la trésorerie immédiate ; pour l'acheteur, un accès garanti." },
    { k:"fait", s:"GEN", h:"Le marché secondaire", p:"Ensuite, les bouteilles se revendent : ventes aux enchères (Sotheby's, Christie's), marchands spécialisés, et des indices de prix comme le Liv-ex à Londres." },
    { k:"fait", s:"OPT", h:"La particularité Petrus", p:"Selon L'Optimum (2016), la famille Moueix est à la fois propriétaire et négociante : elle maîtrise la vente sans dépendre des intermédiaires classiques." },
    { k:"analyse", s:"ANA", h:"Lecture business", p:"Le négoce est un canal de distribution. Celui qui contrôle le canal contrôle le prix, la clientèle et l'image. C'est pourquoi l'histoire de Petrus est autant une histoire de distribution que de terroir." }
  ],
  cards:[
    { id:"c120", q:"Quels sont les trois acteurs de la Place de Bordeaux ?", o:["Propriété, courtier, négociant","Producteur, banque, État","Cave, restaurant, client","Coopérative, grossiste, supermarché"], x:"La propriété vend au négociant, souvent par l'intermédiaire d'un courtier.", n:"allocation", s:"GEN" },
    { id:"c121", q:"Qu'est-ce qu'une vente « en primeur » ?", o:["Vendre le vin encore en barrique, livré environ deux ans plus tard","Vendre uniquement aux premiers clients","Vendre le vin le plus jeune en supermarché","Une vente aux enchères"], x:"Une vente au printemps qui suit la vendange, avec une livraison différée.", n:"prix", s:"GEN" },
    { id:"c122", q:"Qu'est-ce que le Liv-ex ?", o:["Un marché et un indice des prix des grands vins, à Londres","Un classement des vins de Pomerol","Une maison de négoce bordelaise","Une levure"], x:"London International Vintners Exchange : la référence du marché secondaire.", n:"prix", s:"GEN" },
    { id:"c123", q:"Qu'est-ce qui rend la distribution de Petrus particulière, selon L'Optimum ?", o:["La famille est à la fois propriétaire et négociante","Petrus se vend uniquement en supermarché","Petrus se vend seulement aux enchères","L'État fixe le prix"], x:"Propriétaire et négociant : un contrôle de toute la chaîne.", n:"allocation", s:"OPT" }
  ]
},

/* ===== J14 — 2 janv ===== */
{ id:"L13", day:"2027-01-02", phase:3, min:9, title:"La distribution de Petrus",
  hook:"Ton interlocuteur est business developer. Cette leçon est son terrain : sois précis.",
  nodes:["allocation","revendeurs","prix"],
  blocks:[
    { k:"fait", s:"DRB,DECD", h:"Clés Distribution", p:"En 2013-2014, Petrus crée sa propre structure de distribution, Clés Distribution. Elle distribue Petrus dans le monde, de manière indépendante de Duclot, la maison de négoce de la même famille (Decanter)." },
    { k:"fait", s:"OPT", h:"Une liste d'allocation", p:"Les acheteurs se battent pour figurer sur la liste des bénéficiaires d'allocation (L'Optimum, 2016). Pour le millésime 2022, le marchand britannique Corney & Barrow réservait sa part à ses clients les plus fidèles et les plus réguliers." },
    { k:"fait", s:"OPT", h:"La marge partagée", p:"Olivier Berrouet explique que la famille n'a jamais voulu capter toute la marge, pour que les revendeurs profitent eux aussi du succès de Petrus (L'Optimum, 2016)." },
    { k:"fait", s:"OPT,WEN", h:"Quelques chiffres datés", p:"Prix de sortie annoncés : 690 € HT pour 2010, 390 € HT pour 2012 (L'Optimum). En 2016, la France et les pays anglo-saxons représentaient chacun environ un tiers des ventes. La moyenne relevée par Wine-Searcher (via Wikipédia EN) était d'environ 4 100 $ la bouteille en 2024." },
    { k:"fait", s:"PET", h:"Le site officiel", p:"La page d'accueil de petrus.com sert surtout à identifier une bouteille (« Cliquez pour identifier votre bouteille »). C'est un outil d'authentification, pas un site de vente." },
    { k:"analyse", s:"ANA", h:"Lecture business", p:"Remarque le nom : « Clés », comme les clés de saint Pierre sur l'étiquette. Le prix de sortie varie fortement selon le millésime : la maison laisse le marché secondaire capter la valeur au-delà, ce qui nourrit la fidélité des revendeurs (boucle R2 sur la carte)." }
  ],
  cards:[
    { id:"c130", q:"Comment s'appelle la structure qui distribue Petrus dans le monde depuis 2013-2014 ?", o:["Clés Distribution","Duclot Export","Moueix International","Place Petrus"], x:"Clés Distribution, indépendante de Duclot (Decanter).", n:"allocation", s:"DRB" },
    { id:"c131", q:"Quelle stratégie de marge Olivier Berrouet décrit-il ?", o:["Ne pas capter toute la marge, pour que les revendeurs en profitent","Maximiser le prix de sortie chaque année","Vendre uniquement en direct","Indexer le prix sur l'or"], x:"Une marge partagée : les revendeurs profitent aussi du succès (L'Optimum, 2016).", n:"revendeurs", s:"OPT" },
    { id:"c132", q:"Prix de sortie annoncés : 2010 vs 2012 ?", o:["690 € HT vs 390 € HT","390 € vs 690 €","Le même prix","5 000 € vs 4 000 €"], x:"Le prix s'adapte au millésime (L'Optimum).", n:"prix", s:"OPT" },
    { id:"c133", q:"À quoi sert d'abord la page d'accueil de petrus.com ?", o:["À identifier (authentifier) une bouteille","À vendre en ligne","À réserver une visite","À s'inscrire à une newsletter"], x:"« Cliquez pour identifier votre bouteille » : un outil contre la contrefaçon.", n:"contrefacon", s:"PET" },
    { id:"c134", t:"r", q:"Explique la boucle « cercle des partenaires » en une phrase.", a:"Une marge laissée aux revendeurs les rend fidèles et motivés ; l'allocation va aux meilleurs clients ; la demande reste forte et qualifiée.", n:"revendeurs", s:"ANA" }
  ]
},

/* ===== J15 — 3 janv ===== */
{ id:"L14", day:"2027-01-03", phase:3, min:10, title:"Petrus, cas d'école du luxe",
  hook:"Petrus applique presque à la lettre les « anti-lois du marketing » du luxe. Voici la lecture d'expert.",
  nodes:["prestige","rarete","discretion","demande"],
  blocks:[
    { k:"fait", s:"VEB", h:"Le bien de Veblen", p:"Thorstein Veblen (1899) décrit la consommation ostentatoire. Pour certains biens, un prix élevé augmente le désir, car il signale un statut." },
    { k:"fait", s:"KAP", h:"Les anti-lois (Kapferer & Bastien, 2009)", p:"Dans The Luxury Strategy, ils opposent luxe et marketing classique. Parmi leurs « anti-lois » : ne pas répondre à la hausse de la demande, rendre l'achat difficile, augmenter les prix avec le temps, et « le luxe n'est pas comparatif » (oublier le positionnement face aux concurrents)." },
    { k:"analyse", s:"ANA", h:"Petrus, anti-loi par anti-loi", p:"Ne pas répondre à la demande : 11,4 ha, pas de second vin. Rendre l'achat difficile : l'allocation, la liste des bénéficiaires. Ne pas se comparer : pas de classement, pas de « château ». Le silence : peu ou pas de publicité (L'Optimum, 2016)." },
    { k:"fait", s:"WFR", h:"Le récit circule seul", p:"Selon Wikipédia FR, Hercule Poirot boit du Petrus dans Mort sur le Nil, et le vin apparaît dans plusieurs films et séries. La culture populaire fait la publicité que la maison ne fait pas." },
    { k:"analyse", s:"ANA", h:"Une analogie utile", p:"Les sacs les plus recherchés des grandes maisons de maroquinerie fonctionnent de la même façon : une offre limitée, l'accès réservé aux clients fidèles, un marché de revente plus cher que le prix boutique. La différence : chez Petrus, la limite est physique (la butte), pas décidée. C'est plus crédible." },
    { k:"analyse", s:"ANA", h:"La phrase à retenir", p:"Petrus ne communique pas : il contrôle. Il contrôle le terroir, la sélection, le canal et le récit." }
  ],
  cards:[
    { id:"c140", q:"Qu'est-ce qu'un « bien de Veblen » ?", o:["Un bien dont le prix élevé augmente le désir","Un bien de première nécessité","Un bien dont la demande baisse quand le revenu monte","Un bien sans marque"], x:"Le prix signale le statut (Veblen, 1899).", n:"demande", s:"VEB" },
    { id:"c141", q:"Laquelle de ces règles est une « anti-loi » du luxe selon Kapferer & Bastien ?", o:["Ne pas répondre à la hausse de la demande","Baisser les prix pour gagner des parts de marché","Se comparer aux concurrents dans la publicité","Vendre partout"], x:"Ne pas suivre la demande : la rareté est préservée.", n:"rarete", s:"KAP" },
    { id:"c142", q:"Quelle pratique Petrus incarne-t-elle « rendre l'achat difficile » ?", o:["L'allocation sur liste de bénéficiaires","Les soldes","Les ventes en supermarché","Le cashback"], x:"Il faut mériter son allocation.", n:"allocation", s:"OPT" },
    { id:"c143", q:"Selon Wikipédia, dans quelle histoire Hercule Poirot boit-il du Petrus ?", o:["Mort sur le Nil","Le Crime de l'Orient-Express","Dix petits nègres","Le Meurtre de Roger Ackroyd"], x:"Mort sur le Nil (Wikipédia FR).", n:"recit", s:"WFR" },
    { id:"c144", t:"r", q:"En une phrase : pourquoi la rareté de Petrus est-elle plus crédible que celle d'une maison de mode ?", a:"Parce qu'elle est physique (11,4 ha sur une seule butte) et non décidée par le marketing ; personne ne peut accuser la maison de rareté artificielle.", n:"rarete", s:"ANA" }
  ]
},

/* ===== J16 — 4 janv ===== */
{ id:"L15", day:"2027-01-04", phase:3, min:9, title:"Risques et avenir",
  hook:"Un expert ne fait pas que l'éloge : il voit les fragilités du système. Ce sont aussi d'excellentes questions à poser.",
  nodes:["climat","contrefacon","capital","famille"],
  blocks:[
    { k:"analyse", s:"ANA", h:"Le climat", p:"Pour tout Bordeaux, le réchauffement avance les maturités et élève les degrés. Petrus repose sur un seul terroir et un seul cépage : l'enjeu est réel. Ne l'affirme pas ; demande comment ils s'adaptent." },
    { k:"fait", s:"GEN", h:"La contrefaçon", p:"Les grands vins sont la cible de faussaires. L'affaire Rudy Kurniawan, condamné aux États-Unis en 2013 pour fraude au vin, a marqué le marché. Le site officiel de Petrus propose d'authentifier une bouteille." },
    { k:"analyse", s:"ANA", h:"La spéculation", p:"Quand une bouteille s'achète pour être revendue plutôt que bue, le lien avec l'amateur s'affaiblit. Le prix dépend alors d'un marché qui peut se retourner (boucle B2)." },
    { k:"fait", s:"OPT", h:"La transmission", p:"Selon L'Optimum, Jean-Pierre Moueix avait prévu un partage entre ses fils : la marque d'un côté, la production et la vente de l'autre. La vente est ensuite passée des Établissements J.-P. Moueix (Christian) à Duclot (Jean-François), puis la gestion a été confiée à Jean Moueix." },
    { k:"fait", s:"WFR,DEC18", h:"Le capital extérieur", p:"La famille a ouvert 20 % du capital en 2018 tout en gardant 80 %. Interrogé alors par Les Echos, Jean Moueix présentait cette arrivée comme un soutien au développement de long terme (selon la presse)." },
    { k:"analyse", s:"ANA", h:"Lecture business", p:"Trois risques sont systémiques : un terroir unique face au climat, la confiance face à la fraude, la gouvernance face au temps. La force de Petrus, c'est la concentration. C'est aussi sa fragilité." }
  ],
  cards:[
    { id:"c150", q:"Pourquoi le climat est-il un risque particulier pour Petrus ?", o:["Un seul terroir et un seul cépage : aucune diversification","Le domaine est en altitude","Il n'y a pas d'irrigation possible dans le monde","Le Merlot ne pousse qu'en Italie"], x:"La concentration fait la force et la fragilité (analyse).", n:"climat", s:"ANA" },
    { id:"c151", q:"Qui est Rudy Kurniawan ?", o:["Un faussaire de grands vins condamné aux États-Unis en 2013","Un œnologue de Petrus","Un critique de vin","L'actionnaire de 2018"], x:"Son affaire a marqué le marché des vins rares.", n:"contrefacon", s:"GEN" },
    { id:"c152", q:"Quelle part du capital la famille Moueix a-t-elle conservée en 2018 ?", o:["80 %","51 %","20 %","100 %"], x:"80 % (20 % à Alejandro Santo Domingo).", n:"capital", s:"DEC18" },
    { id:"c153", t:"r", q:"Cite les trois risques systémiques de Petrus.", a:"Le climat (un terroir et un cépage uniques), la confiance (contrefaçon, spéculation), la gouvernance (transmission familiale, capital extérieur).", n:"contrefacon", s:"ANA" }
  ]
},

/* ===== J17 — 5 janv ===== */
{ id:"L16", day:"2027-01-05", phase:4, min:10, title:"Le système complet + l'art du mentorat",
  hook:"Aujourd'hui, tu relies tout. Puis on prépare la relation, qui compte plus que le quiz.",
  nodes:["terroir","rarete","prestige","famille","revendeurs"],
  blocks:[
    { k:"analyse", s:"ANA", h:"Le système en 30 secondes", p:"Une butte d'argile unique → un vin rare et constant → du prestige, nourri par le récit et la discrétion → une demande supérieure à l'offre → un prix qui monte. Une famille qui pense long terme protège le tout : pas de second vin, une marge partagée, un canal contrôlé. Les freins sont le climat, la fraude et la spéculation." },
    { k:"conseil", s:"ANA", h:"Exercice : à voix haute", p:"Ouvre l'onglet Carte et raconte le système en suivant les flèches, en moins d'une minute. C'est la meilleure préparation : expliquer simplement prouve qu'on a compris." },
    { k:"conseil", s:"ANA", h:"Le mentorat : donner autant que prendre", p:"Un mentor n'est pas un guichet d'emploi. Arrive avec de la curiosité, deux ou trois questions précises et une demande claire mais légère (un conseil, un contact). Après le rendez-vous, un message de remerciement sous 24 h, avec un point précis de la conversation." },
    { k:"conseil", s:"ANA", h:"Ton récit en 30 secondes", p:"Prépare trois phrases : d'où tu viens, ce que tu cherches, pourquoi le vin et le luxe t'attirent. Tu les écriras dans l'onglet Rendez-vous." },
    { k:"conseil", s:"ANA", h:"Ce qu'il faut éviter", p:"Réciter des chiffres, prétendre avoir goûté, parler prix et spéculation comme un investisseur, émettre un jugement sur la famille ou l'actionnaire. La bonne posture est celle d'un passionné bien préparé, pas d'un expert autoproclamé." }
  ],
  cards:[
    { id:"c160", t:"r", q:"Raconte le système Petrus en une phrase, de la butte au prix.", a:"Terroir unique → rareté + qualité → prestige (récit, discrétion) → demande > offre → prix ; la famille protège le tout (pas de second vin, marge partagée, canal contrôlé).", n:"prestige", s:"ANA" },
    { id:"c161", q:"Quelle est la meilleure posture face à un mentor potentiel ?", o:["Curieux, préparé, avec une demande claire mais légère","Montrer qu'on sait tout","Demander directement un poste","Parler surtout de soi"], x:"La relation avant la transaction.", n:"famille", s:"ANA" },
    { id:"c162", q:"Quand envoyer le message de remerciement ?", o:["Dans les 24 h, avec un point précis de la conversation","Un mois plus tard","Jamais, cela fait insistant","Le soir même, avec ton CV en pièce jointe"], x:"Rapide, personnel, sans pression.", n:"famille", s:"ANA" }
  ]
},

/* ===== J18 — 6 janv ===== */
{ id:"L17", day:"2027-01-06", phase:4, min:10, title:"Répétition générale",
  hook:"Aujourd'hui, pas de nouveau contenu : tu t'entraînes à la conversation. Ouvre l'onglet Rendez-vous → Simulateur.",
  nodes:["recit","allocation"],
  blocks:[
    { k:"conseil", s:"ANA", h:"Comment s'entraîner", p:"Pour chaque scène : lis la réplique, réponds À VOIX HAUTE pendant 30 secondes, puis compare avec les points clés. Fais-en au moins quatre." },
    { k:"conseil", s:"ANA", h:"Puis choisis tes trois questions", p:"Dans l'onglet Rendez-vous, marque d'une étoile les trois questions que tu poseras vraiment. Trois suffisent : mieux vaut une vraie discussion qu'un interrogatoire." }
  ],
  cards:[]
},

/* ===== J19 — 7 janv (veille) ===== */
{ id:"L18", day:"2027-01-07", phase:4, min:10, title:"La veille : les 20 essentiels",
  hook:"Dernière révision, la veille du rendez-vous. Ta mémoire est au maximum demain.",
  nodes:[],
  blocks:[
    { k:"conseil", s:"ANA", h:"Le programme", p:"1) Fais tes révisions du jour. 2) Ouvre Rendez-vous → Les 20 essentiels et lis-les à voix haute. 3) Dors bien : le sommeil consolide ce que tu as appris." }
  ],
  cards:[]
}
],

/* ---------------- LES 20 ESSENTIELS (veille) ---------------- */
golden: [
  "Petrus est à Pomerol, sur la rive droite de Bordeaux. L'appellation date de 1936, couvre environ 800 ha et n'a aucun classement.",
  "11,4 ha sur « la Boutonnière », une butte d'argile bleue riche en fer qui affleure à la surface.",
  "100 % Merlot depuis 2010, avec des vignes de plus de 40 ans.",
  "Environ 30 000 bouteilles par an (environ 2 500 caisses).",
  "Pas de second vin : les lots écartés ne portent jamais la marque.",
  "Pas de château : le nom est « Petrus », et saint Pierre tient les clés sur l'étiquette.",
  "Les Arnaud au XIXe siècle, puis Mme Edmond Loubat, hôtelière à Libourne : des parts dès 1925, seule propriétaire en 1945.",
  "1947 : deux magnums offerts au lord-maire de Londres pour le mariage de la princesse Elizabeth.",
  "Jean-Pierre Moueix obtient l'exclusivité de la vente après-guerre. À New York, Le Pavillon fait de Petrus un favori des Kennedy.",
  "1964 : arrivée de Jean-Claude Berrouet (45 millésimes) et rachat de parts par Moueix.",
  "1969-1970 : environ 5 ha achetés à Gazin, de 7 à 11,4 ha.",
  "1956 : le gel et le choix du recépage plutôt que de replanter (le millésime 1956 n'existe pas).",
  "Jean-François Moueix est propriétaire (Groupe Duclot) ; Jean Moueix assure la direction générale depuis 2014.",
  "Olivier Berrouet est responsable du vignoble et du vin depuis 2008.",
  "2018 : 20 % pour Alejandro Santo Domingo, 80 % restent à la famille.",
  "Clés Distribution (2013-2014) distribue Petrus dans le monde ; la marge est partagée avec les revendeurs.",
  "Cuves béton, puis 12 à 16 mois en barriques dont la moitié sont neuves ; vendange manuelle en deux à trois jours.",
  "Grands millésimes : 1945, 1947, 1961, 1982, 1989, 1990, 2000, 2009, 2010. Absents : 1956, 1965, 1991.",
  "Douze bouteilles de Petrus 2000 ont passé environ 14 mois dans la Station spatiale internationale (2019-2021).",
  "Le système : terroir unique → rareté → prestige → demande → prix ; la famille protège le tout ; les freins sont le climat, la fraude et la spéculation."
],

/* ---------------- SIMULATEUR ---------------- */
sim: [
  { q:"« Alors, tu connais un peu Petrus ? »",
    keys:["De l'humilité, puis un détail précis : « Je me suis plongé dedans ces dernières semaines. Ce qui m'a frappé, c'est que tout part d'une seule butte d'argile. »","Une question en retour : « Comment tu le racontes, toi, à quelqu'un qui découvre ? »"],
    trap:"Réciter des dates d'affilée. On veut une curiosité sincère, pas une interrogation écrite." },
  { q:"« Tu as déjà goûté un Petrus ? »",
    keys:["La vérité : « Non, pas encore. »","Rebondir : « Qu'est-ce qui change le plus d'un millésime à l'autre, selon toi ? »"],
    trap:"Mentir, ou inventer une note de dégustation." },
  { q:"« Pourquoi on ne fait pas de second vin, à ton avis ? »",
    keys:["La protection de marque : aucune bouteille Petrus ne doit décevoir.","La rareté renforcée : on ne suit pas la demande (Kapferer).","Un coût d'opportunité assumé grâce à la gouvernance familiale de long terme."],
    trap:"Le présenter comme une simple contrainte technique." },
  { q:"« Tu sais comment on distribue Petrus ? »",
    keys:["« Si j'ai bien compris, via Clés Distribution depuis 2013-2014, avec une allocation aux partenaires fidèles. »","« Et une philosophie de marge partagée avec les revendeurs, si c'est toujours d'actualité ? »","Demander : « Comment ton rôle s'inscrit dans ce modèle ? »"],
    trap:"Affirmer des chiffres de prix ou de volumes par marché." },
  { q:"« Que penses-tu de l'arrivée d'un actionnaire extérieur en 2018 ? »",
    keys:["Rester factuel : 20 %, la famille garde 80 % et le contrôle.","Une lecture neutre : ouvrir le capital sans ouvrir la gouvernance.","Une question : « Qu'est-ce que ça a changé, concrètement ? »"],
    trap:"Juger, ou spéculer sur la valorisation et les finances de la famille." },
  { q:"« Qu'est-ce qui t'attire dans le vin et le luxe ? »",
    keys:["Ton récit en 30 secondes.","Ton angle personnel : les systèmes, le temps long, des marques construites par la rareté plutôt que par le marketing.","Un lien avec Petrus : « Votre maison en est l'exemple le plus pur que j'aie étudié. »"],
    trap:"Une réponse générique sur le « prestige » ou le « rêve »." },
  { q:"« Et toi, tu cherches quoi en ce moment ? »",
    keys:["Clair et court : le type de poste, le secteur, ce que tu apportes.","Une demande légère : « J'aimerais beaucoup ton regard sur la façon d'y entrer. »"],
    trap:"Demander un poste directement, ou se disperser." },
  { q:"Il évoque un marché des grands vins difficile.",
    keys:["Écouter d'abord.","Une question systémique : « Dans un marché qui ralentit, est-ce que l'allocation et la fidélité des partenaires deviennent encore plus importantes ? »"],
    trap:"Donner des chiffres de marché non vérifiés, ou parler comme un investisseur." },
  { q:"« Pourquoi Pomerol n'a pas de classement, selon toi ? »",
    keys:["Un fait : l'appellation a été créée en 1936 et n'a jamais eu de classement (INAO).","Une lecture : le prestige vient de la réputation de chaque cru.","Un parallèle : Cheval Blanc, Ausone et Angélus ont quitté le classement de Saint-Émilion."],
    trap:"Dire que c'est « parce que Pomerol est moins bien »." },
  { q:"« Qu'est-ce que tu retiens de l'histoire de la maison ? »",
    keys:["Deux familles et le temps long : Moueix (propriété, commerce) et Berrouet (vin, depuis 1964).","Une scène marquante : Mme Loubat et le recépage de 1956, ou les magnums de 1947.","« Le contrôle de la distribution a précédé la propriété : ça m'a frappé. »"],
    trap:"Confondre les branches Christian et Jean-François." },
  { q:"Fin du rendez-vous : « Bon, on reste en contact ! »",
    keys:["Remercier précisément : « Merci pour ce que tu m'as dit sur… »","Proposer une suite concrète : « Je te tiens au courant de mes démarches. Je peux revenir vers toi dans un mois ? »","Le lendemain : un message court qui reprend un point de la conversation."],
    trap:"Partir sans suite, ou envoyer son CV le soir même sans qu'il l'ait demandé." }
],

/* ---------------- QUESTIONS À POSER ---------------- */
questions: [
  "Comment ton rôle de business developer s'articule-t-il avec Clés Distribution et les partenaires ?",
  "Comment décidez-vous de l'allocation d'un millésime entre les marchés ?",
  "Qu'est-ce qui fait un bon partenaire distributeur pour Petrus ?",
  "Comment une maison aussi discrète pense-t-elle sa communication aujourd'hui ?",
  "Comment le changement climatique modifie-t-il le travail à la vigne ?",
  "Qu'a changé concrètement l'arrivée d'un actionnaire extérieur en 2018 ?",
  "Comment transmet-on une culture du temps long dans une petite équipe ?",
  "Quelles compétences sont les plus recherchées dans le monde du vin fin aujourd'hui ?",
  "Si tu étais à ma place, par où commencerais-tu ?",
  "Y a-t-il quelqu'un que tu me conseillerais de rencontrer ?"
],

/* ---------------- GLOSSAIRE ---------------- */
glossary: [
  ["Allocation","Quantité attribuée à chaque acheteur quand la demande dépasse l'offre."],
  ["Appellation (AOC)","Zone et règles de production protégées (l'AOC Pomerol date de 1936)."],
  ["Argile bleue","Sol argileux riche en fer qui retient l'eau ; il fait la signature de Petrus."],
  ["Assemblage","Mélange de plusieurs cépages ou lots. Petrus est mono-cépage (Merlot)."],
  ["Barrique","Fût de chêne de 225 L dans lequel le vin est élevé."],
  ["Boutonnière (la)","Nom de la butte d'argile où se trouve Petrus."],
  ["Caudalie","Unité de longueur en bouche : 1 seconde."],
  ["Cépage","Variété de raisin (Merlot, Cabernet Sauvignon…)."],
  ["Chai","Bâtiment où le vin est vinifié et élevé."],
  ["Courtier","Intermédiaire entre la propriété et le négociant, sur la Place de Bordeaux."],
  ["Cru","Vin d'un lieu précis ; par extension, la propriété elle-même."],
  ["Élevage","Période de maturation du vin avant la mise en bouteille."],
  ["En primeur","Vente du vin encore en barrique, livré plus tard."],
  ["Grand vin","Le vin principal d'une propriété (par opposition au second vin)."],
  ["Graves","Sols de galets et de graviers (rive gauche, et une partie de Pomerol)."],
  ["Libournais","La rive droite de Bordeaux, autour de Libourne."],
  ["Liv-ex","Marché et indice de référence des grands vins, à Londres."],
  ["Macération","Contact du jus avec les peaux, qui donne couleur et tanins."],
  ["Magnum","Bouteille de 1,5 L (deux bouteilles)."],
  ["Malolactique","Fermentation qui assouplit l'acidité du vin."],
  ["Millésime","Année de la récolte."],
  ["Négociant","Maison qui achète aux propriétés et distribue dans le monde."],
  ["Place de Bordeaux","Le système propriété → courtier → négociant."],
  ["Recépage","Taille des ceps au ras du sol pour qu'ils repartent (Petrus, après 1956)."],
  ["Robe","Couleur et aspect du vin."],
  ["Second vin","Deuxième vin d'une propriété, issu des lots écartés. Petrus n'en a pas."],
  ["Tanins","Composés qui assèchent la bouche et structurent le vin."],
  ["Terroir","Ensemble sol + climat + savoir-faire d'un lieu."],
  ["Tri optique","Sélection des baies par caméra."],
  ["Vin de goutte / de presse","Le vin qui coule seul / celui obtenu en pressant les peaux."]
],

/* ---------------- ATELIER DÉGUSTATION (optionnel) ---------------- */
tasting: {
  intro:"Optionnel, mais très efficace : goûter fixe la théorie dans ta mémoire. Achète trois bouteilles abordables et compare-les.",
  wines:[
    "Un Pomerol (ou un Lalande-de-Pomerol, son voisin moins cher) : Merlot sur argile.",
    "Un Saint-Émilion : rive droite, sur calcaire.",
    "Un Pauillac ou un Haut-Médoc : rive gauche, dominé par le Cabernet Sauvignon."
  ],
  grid:["Robe : intensité de la couleur ?","Nez : fruits rouges, noirs, boisé, épices ?","Tanins : soyeux ou accrocheurs ?","Acidité : fait-elle saliver ?","Longueur : combien de secondes ?","Lequel préfères-tu, et pourquoi ?"]
}

};
