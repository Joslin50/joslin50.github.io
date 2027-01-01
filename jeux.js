/* ============================================================
   LES JEUX DU SITE. C'est le seul fichier à changer.

   Nouvelle version d'un jeu :
     dans « versions », copie un bloc { ... }, colle-le TOUT EN HAUT
     de la liste et change le nom, la date, la taille et le lien.
     La première de la liste est toujours la version mise en avant.

   Nouveau trailer :
     mets la vidéo dans le dossier media, puis change « trailer ».

   Nouveau jeu :
     copie tout un jeu, de { id: ... } jusqu'à  },  et change les textes.

   Les zips sont dans le dossier « telechargements » du site.
     « lien » peut aussi être n'importe quelle adresse https (Google Drive,
     itch.io, GitHub Releases...).
     Un lien vide ("") affiche « Lien bientôt en ligne ».

   Un zip de plus de 100 Mo est refusé par GitHub : il est découpé en
     « morceaux », que le bouton recolle en un seul zip (« fichier » est
     son nom, « octets » sa taille exacte).
   ============================================================ */

window.JEUX = [
  {
    id: "reign-of-the-lords",
    nom: "Reign of the Lords",
    accroche: "Règne depuis ton trône. Bats-toi avec ton armée.",
    police: "Uncial Antiqua",
    fond: "#6e1a1c", texte: "#fff1d6", accent: "#f0c96a", surAccent: "#2a1208",
    icone: "media/reign-icone.png",
    boucle: "media/reign-boucle.mp4",
    trailer: "media/reign-trailer.mp4",
    affiche: "media/reign-charge.jpg",
    couverture: "media/reign-charge.jpg",
    description: [
      "Tu peux partir de rien, avec deux écus et un gourdin : tu prends des petits boulots, tu recrutes, et un jour tu choisis ta terre. Ou tu commences avec une cabane et un titre. Assis à ta table, tu reçois tes conseillers, tu lis tes lettres, tu décides. Et quand la guerre arrive, tu te lèves et tu te bats toi-même, au milieu de tes soldats.",
      "Les batailles se jouent en plaine ou devant un château : échelles, bélier, trébuchet, fagots jetés dans les douves. En face, on t'attend avec de l'huile, des pierres et un grappin qui soulève ton bélier. Les murs tombent, et il reste encore le donjon."
    ],
    chiffres: [["6", "peuples"], ["55", "troupes"], ["5", "châteaux différents"], ["7", "machines de siège"]],
    images: [
      ["media/reign-trone.jpg", "Un conseiller vient te parler"],
      ["media/reign-corbeau.jpg", "Le corbeau soulève le bélier"],
      ["media/reign-rempart.jpg", "On se bat sur le rempart"],
      ["media/reign-donjon.jpg", "Le dernier refuge : le donjon"]
    ],
    versions: [
      { nom: "Version 1.2", date: "1er janvier 2027", taille: "174 Mo", note: "Nouveau : partir de rien avec deux écus, un registre des visites, des champions, et des galeries de bois sur les murs", lien: "",
        fichier: "Reign-of-the-Lords-v1.2.zip", octets: 174331478,
        morceaux: ["Reign-of-the-Lords-v1.2.partie0.bin", "Reign-of-the-Lords-v1.2.partie1.bin"].map(m => "https://joslin50.github.io/telechargements/" + m) }
    ],
    reprise: "Ta partie est enregistrée sur ton PC, pas dans le dossier du jeu. Tu peux installer une nouvelle version et retrouver ton royaume.",
    aPlusieurs: [
      "Ouvrez Steam, puis lancez le jeu. Steam affiche « Spacewar » : c'est normal.",
      "Pour un royaume à cinq trônes : « Régner avec des amis ». Pour une simple bataille : « Champ de bataille ».",
      "Pour un duel : « Champ de bataille », puis « Arène, joute ».",
      "Celui qui héberge invite les autres par Steam, ou ils trouvent sa partie dans la liste.",
      "Tout le monde doit avoir la même version."
    ]
  },
  {
    id: "factory-never-fall",
    nom: "Factory Never Fall",
    accroche: "Construis ton usine. Envoie-la à la guerre.",
    police: "Barlow Condensed",
    fond: "#4a2347", texte: "#fff3e6", accent: "#ff8a1f", surAccent: "#241018",
    icone: "media/factory-icone.png",
    boucle: "media/factory-boucle.mp4",
    trailer: "media/factory-trailer.mp4",
    affiche: "media/factory-affiche.jpg",
    couverture: "media/factory-bataille.jpg",
    description: [
      "Pose tes foreuses, relie tes tapis, amène le courant : ton usine fabrique une armée toute seule. Quand tu es prêt, lance l'assaut et regarde-la traverser la carte jusqu'à la base d'en face.",
      "Entre deux manches, tu achètes, tu agrandis, tu améliores. Et tu fusionnes deux troupes pour en inventer une troisième, qui garde les pouvoirs des deux."
    ],
    chiffres: [["49", "troupes"], ["1 000+", "fusions possibles"], ["16", "ressources"], ["1 contre 1", "contre un ami ou l'IA"]],
    images: [
      ["media/factory-usine.jpg", "Une usine en plein régime"],
      ["media/factory-armee.jpg", "L'armée au complet"],
      ["media/factory-atelier.jpg", "La construction, vue du dessus"],
      ["media/factory-desert.jpg", "Une autre carte, dans le désert"]
    ],
    versions: [
      { nom: "Version 5", date: "30 décembre 2026", taille: "65 Mo", note: "Nouveau : le Cœur se déplace, quatre foreuses rares, des fusions à deux armes, et on voit d'un coup d'œil quelle usine manque de quoi", lien: "https://joslin50.github.io/telechargements/Factory-Never-Fall-v5.zip" },
      { nom: "Version 4", date: "29 décembre 2026", taille: "63 Mo", note: "", lien: "https://joslin50.github.io/telechargements/Factory-Never-Fall-v4.zip" },
      { nom: "Version 3", date: "28 décembre 2026, 23 h 39", taille: "63 Mo", note: "", lien: "https://joslin50.github.io/telechargements/Factory-Never-Fall-v3.zip" },
      { nom: "Version 2.1", date: "28 décembre 2026, 22 h 49", taille: "63 Mo", note: "Joue aussi avec la version 2", lien: "https://joslin50.github.io/telechargements/Factory-Never-Fall-v2.1.zip" },
      { nom: "Version 2", date: "28 décembre 2026, 22 h 29", taille: "63 Mo", note: "Joue aussi avec la version 2.1", lien: "https://joslin50.github.io/telechargements/Factory-Never-Fall-v2.zip" },
      { nom: "Version 1", date: "28 décembre 2026, 20 h 21", taille: "45 Mo", note: "La toute première partagée", lien: "https://joslin50.github.io/telechargements/Factory-Never-Fall-v1.zip" }
    ],
    reprise: "Ton ami est resté sur une ancienne version ? Prenez tous les deux la même ici, et la partie s'ouvre. Ton grade reste sur ton PC, même si tu changes de version.",
    aPlusieurs: [
      "Ouvrez Steam tous les deux, puis lancez le jeu.",
      "Le premier clique sur « Héberger », puis « Inviter un ami Steam ».",
      "Le second clique sur « Rejoindre » et choisit la partie dans la liste.",
      "Sans Steam : l'hôte fait « Copier l'adresse » et l'envoie, l'autre la colle dans « Rejoindre »."
    ]
  },
  {
    id: "fluppy-industrys",
    nom: "Fluppy Industry's",
    accroche: "Un magasin de peluches parfaitement légal.",
    police: "Jersey 15",
    fond: "#bfe2df", texte: "#14181c", accent: "#14181c", surAccent: "#ffe14a",
    icone: "media/fluppy-icone.png",
    boucle: "media/fluppy-boucle.mp4",
    trailer: "media/fluppy-trailer.mp4",
    affiche: "media/fluppy-affiche.jpg",
    couverture: "media/fluppy-equipe.jpg",
    description: [
      "Le groupe Halden fabrique des peluches. Dedans, il y a des armes de guerre, et parfois du C4. Tu entres avec tes potes, tu récupères trois preuves, tu bats le chef et tu ressors, si le bâtiment tient encore debout.",
      "Vous n'avez pas d'armes, seulement des âmes : trois par mission, chacune avec ses pouvoirs, et trois âmes font trois vies. Tout se casse, y compris ce qu'il ne fallait pas casser."
    ],
    chiffres: [["44", "âmes à collectionner"], ["14", "missions"], ["12 m", "la taille des boss"], ["1 à 6", "joueurs en coop"]],
    images: [
      ["media/fluppy-trex.jpg", "Un T-Rex lâché en pleine rue"],
      ["media/fluppy-sabre.jpg", "Le Sabreur, une des 44 âmes"],
      ["media/fluppy-ver.jpg", "Le ver géant du Sahara"],
      ["media/fluppy-neige.jpg", "Une avalanche en pleine mission"]
    ],
    versions: [
      { nom: "Version 4", date: "29 décembre 2026", taille: "243 Mo", note: "", lien: "",
        fichier: "Fluppy-Industrys-v4.zip", octets: 243376465,
        morceaux: ["Fluppy-Industrys-v4.partie0.bin", "Fluppy-Industrys-v4.partie1.bin", "Fluppy-Industrys-v4.partie2.bin"].map(m => "https://joslin50.github.io/telechargements/" + m) }
    ],
    reprise: "Ta progression est enregistrée sur ton PC, pas dans le dossier du jeu. Tu peux donc installer une nouvelle version et retrouver tes âmes. Pour jouer ensemble, tout le monde doit avoir la même version.",
    aPlusieurs: [
      "Ouvrez Steam, puis lancez le jeu. Steam affiche « Spacewar » : c'est normal.",
      "Allez au tableau de la planque. Celui qui héberge ouvre la partie.",
      "Les autres la voient dans la liste et la rejoignent.",
      "Sans Steam : l'hôte donne son code, les autres le tapent. La voix se fait sur Discord."
    ]
  }
];
