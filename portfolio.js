const samples = {
  en: {
    learn: ["Start with JavaScript fundamentals, then build a React app and connect a REST API.", "Start with Python and pandas, then practice exploratory analysis and model evaluation.", "Start with image preprocessing, then train and evaluate a small image classifier."],
    review: ["Specific details about the product and its use provide more context for a moderator.", "Repeated superlatives and no product details make this sample worth a closer look.", "This sample includes both praise and criticism. Check specific claims against the listing."],
    travel: ["Rouen sample itinerary: cathedral in the morning, lunch in the old town, and a Seine walk.", "Rouen sample itinerary: cathedral, Musée des Beaux-Arts and a walk through the old town.", "Rouen sample itinerary: cathedral, Musée des Beaux-Arts, Gros-Horloge, old town and Seine walk."]
  },
  fr: {
    learn: ["Commencez par JavaScript, puis créez une application React et connectez une API REST.", "Commencez par Python et pandas, puis pratiquez l’analyse exploratoire et l’évaluation de modèles.", "Commencez par le prétraitement d’images, puis entraînez et évaluez un petit classificateur."],
    review: ["Les détails sur le produit et son usage donnent davantage de contexte à la modération.", "Les superlatifs répétés et l’absence de détails sur le produit méritent un examen.", "Cet avis mêle éloges et critiques. Vérifiez les affirmations précises avec la fiche produit."],
    travel: ["Exemple à Rouen : cathédrale le matin, déjeuner dans le centre ancien et promenade au bord de la Seine.", "Exemple à Rouen : cathédrale, musée des Beaux-Arts et promenade dans le centre ancien.", "Exemple à Rouen : cathédrale, musée des Beaux-Arts, Gros-Horloge, centre ancien et bords de Seine."]
  }
};
const language = document.documentElement.lang;
for (const demo of document.querySelectorAll("[data-demo]")) {
  const select = demo.querySelector("select");
  const result = demo.querySelector(".result");
  const refresh = () => {
    result.textContent = samples[language][demo.dataset.demo][Number(select.value)];
  };
  select.addEventListener("change", refresh);
  refresh();
}
