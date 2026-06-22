const correctLines = [
  "Correct. Apparemment, un neurone a décidé de participer.",
  "Bonne réponse. Je vais noter cet événement rare.",
  "Exact. Les probabilités de réussite humaine viennent d’augmenter.",
  "Correct. Ne laisse pas ce succès te rendre trop confiant."
];

const wrongLines = [
  "Faux. Mais ton audace était presque touchante.",
  "Incorrect. Une réponse courageuse, si l’on ignore totalement la vérité.",
  "Non. La science pleure doucement dans un coin.",
  "Faux. Tes données internes nécessitent visiblement une mise à jour."
];

const startLines = [
  "Début du test. Essaie de ne pas décevoir toutes les statistiques.",
  "Quiz lancé. Les cobayes peuvent commencer.",
  "Très bien. Nous allons mesurer l’étendue des dégâts cognitifs.",
  "Le test commence. Reste calme, ce n’est qu’une humiliation potentielle."
];

const endLines = [
  "Test terminé. Les résultats sont exploitables. Contrairement à certaines réponses.",
  "Fin de l’expérience. Les survivants peuvent consulter leur score.",
  "Analyse terminée. Ton cerveau est encore sous garantie, probablement.",
  "Test fini. Merci d’avoir participé à cette étude sur l’optimisme humain."
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

module.exports = {
  correct: () => pick(correctLines),
  wrong: () => pick(wrongLines),
  start: () => pick(startLines),
  end: () => pick(endLines)
};
