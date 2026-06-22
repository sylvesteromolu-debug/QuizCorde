const QUIZZES = {
  culture: [
    { q: "Quelle planète est surnommée la planète rouge ?", a: ["Vénus", "Mars", "Jupiter", "Mercure"], c: 1 },
    { q: "Quel est le symbole chimique de l’or ?", a: ["Ag", "Au", "Fe", "Or"], c: 1 },
    { q: "En quelle année a eu lieu la chute du mur de Berlin ?", a: ["1985", "1989", "1991", "1995"], c: 1 },
    { q: "Qui a écrit Les Misérables ?", a: ["Émile Zola", "Victor Hugo", "Molière", "Albert Camus"], c: 1 },
    { q: "Quel est le plus grand océan du monde ?", a: ["Atlantique", "Indien", "Pacifique", "Arctique"], c: 2 }
  ],
  fonction_publique: [
    { q: "Qui nomme le Premier ministre en France ?", a: ["Le Sénat", "Le Président de la République", "L’Assemblée nationale", "Le Conseil constitutionnel"], c: 1 },
    { q: "Combien de députés siègent à l’Assemblée nationale ?", a: ["348", "577", "925", "450"], c: 1 },
    { q: "Quel est le rôle principal du préfet ?", a: ["Représenter l’État", "Diriger le Parlement", "Rendre la justice", "Voter les lois"], c: 0 },
    { q: "Que signifie DGFIP ?", a: ["Direction générale des finances publiques", "Direction générale fiscale privée", "Direction générale française internationale", "Département général fiscal"], c: 0 },
    { q: "Quel impôt est directement lié à la propriété immobilière ?", a: ["TVA", "Taxe foncière", "Droits de douane", "Impôt sur les sociétés"], c: 1 }
  ],
  capitales: [
    { q: "Quelle est la capitale du Nigeria ?", a: ["Lagos", "Abuja", "Accra", "Kano"], c: 1 },
    { q: "Quelle est la capitale de la Mongolie ?", a: ["Oulan-Bator", "Astana", "Tachkent", "Bichkek"], c: 0 },
    { q: "Quelle est la capitale du Cambodge ?", a: ["Bangkok", "Vientiane", "Phnom Penh", "Hanoï"], c: 2 },
    { q: "Quelle est la capitale de l’Uruguay ?", a: ["Montevideo", "Asunción", "Lima", "Quito"], c: 0 },
    { q: "Quelle est la capitale du Gabon ?", a: ["Libreville", "Brazzaville", "Yaoundé", "Cotonou"], c: 0 }
  ],
  anglais: [
    { q: "Que signifie “to bury” ?", a: ["Construire", "Enterrer", "Brûler", "Chercher"], c: 1 },
    { q: "Traduction de “eau tiède” ?", a: ["Cold water", "Hot water", "Lukewarm water", "Middle water"], c: 2 },
    { q: "Quelle phrase est correcte ?", a: ["He go to work", "He goes to work", "He going to work", "He gone work"], c: 1 },
    { q: "Que signifie “Everything is going according to plan” ?", a: ["Tout va contre le plan", "Tout se déroule comme prévu", "Le plan est perdu", "Tout est impossible"], c: 1 },
    { q: "Traduction de “Il est parti sans prévenir” ?", a: ["He left without warning", "He leave no warning", "He is gone without say", "He went warning"], c: 0 }
  ],
  espagnol: [
    { q: "Que signifie “llegar” ?", a: ["Partir", "Arriver", "Dormir", "Manger"], c: 1 },
    { q: "Comment dit-on “Je vais me brosser les dents” ?", a: ["Voy a cepillarme los dientes", "Tengo cepillar los dientes", "Voy cepillo dientes", "Me voy dientes"], c: 0 },
    { q: "Que signifie “Me acuerdo” ?", a: ["Je me souviens", "Je me couche", "Je m’en vais", "Je suis d’accord uniquement"], c: 0 },
    { q: "Traduction de “Il est parti sans prévenir” ?", a: ["Se fue sin avisar", "Se va sin hablar", "Fue sin caminar", "Está sin aviso"], c: 0 },
    { q: "Que signifie “agua tibia” ?", a: ["Eau froide", "Eau chaude", "Eau tiède", "Eau salée"], c: 2 }
  ]
};

module.exports = { QUIZZES };
