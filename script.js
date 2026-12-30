
const games = [
  ["Catan","Stratégie","🏝️","3 à 4","60 à 90 min","10 ans","Construis des colonies, développe tes routes et échange des ressources.","Récolte des ressources grâce aux dés. Construis des routes, colonies et villes. Le premier à 10 points gagne."],
  ["Dixit","Famille","🎨","3 à 6","30 min","8 ans","Un jeu d'imagination avec de magnifiques cartes.","Donne un indice sur une carte. Les autres choisissent une carte correspondante et tentent de retrouver la tienne."],
  ["UNO","Cartes","🃏","2 à 10","15 min","7 ans","Débarrasse-toi de toutes tes cartes.","Pose une carte de même couleur ou numéro. Utilise les cartes spéciales et annonce UNO lorsqu'il te reste une carte."],
  ["Échecs","Réflexion","♟️","2","Variable","6 ans","Un grand classique de stratégie.","Déplace tes pièces selon leurs mouvements. Le but est de mettre le roi adverse échec et mat."],
  ["Monopoly","Famille","🏠","2 à 6","60 à 180 min","8 ans","Achète des propriétés et développe ton empire.","Lance les dés, achète des propriétés et collecte les loyers."],
  ["Codenames","Ambiance","🕵️","4 à 8","15 min","14 ans","Un jeu d'association de mots.","Les maîtres-espions donnent des indices pour faire deviner les mots de leur équipe."],
  ["Pandemic","Stratégie","🧬","2 à 4","45 min","8 ans","Un jeu coopératif pour sauver le monde.","Travaillez ensemble pour découvrir les remèdes avant que les épidémies ne deviennent incontrôlables."],
  ["Azul","Stratégie","🔷","2 à 4","30 min","8 ans","Décore un palais avec des carreaux colorés.","Choisis des carreaux et crée des motifs pour marquer des points."],
  ["Skyjo","Cartes","🌈","2 à 8","30 min","8 ans","Obtiens le moins de points possible.","Échange et révèle tes cartes pour réduire ton total."],
  ["7 Wonders","Stratégie","🏛️","3 à 7","30 min","10 ans","Développe une civilisation.","Choisis des cartes pour développer ton économie, ton armée et tes constructions."],
  ["Dobble","Ambiance","👀","2 à 8","15 min","6 ans","Trouve les symboles identiques.","Observe les cartes et trouve rapidement leur symbole commun."],
  ["Cluedo","Réflexion","🔍","2 à 6","45 min","8 ans","Résous une mystérieuse enquête.","Explore les pièces et découvre le personnage, le lieu et l'objet recherchés."],
  ["Carcassonne","Stratégie","🏰","2 à 5","35 min","7 ans","Construis un paysage médiéval.","Pose des tuiles pour créer des routes, villes et abbayes."],
  ["Jungle Speed","Ambiance","🌴","2 à 10","15 min","7 ans","Un jeu de rapidité et d'observation.","Repère les symboles identiques et sois le plus rapide à réagir."],
  ["Time's Up!","Ambiance","⏱️","4 à 12","40 min","12 ans","Fais deviner des personnages.","Fais deviner les mêmes cartes avec des descriptions, des mots et des gestes."],
  ["Mille Bornes","Cartes","🚗","2 à 6","30 min","6 ans","Sois le premier à parcourir 1000 kilomètres.","Joue des cartes kilomètres et protège-toi des attaques."],
  ["Kingdomino","Stratégie","👑","2 à 4","15 min","8 ans","Construis ton propre royaume.","Choisis des dominos et construis un royaume de cinq cases sur cinq."],
  ["Scrabble","Réflexion","🔠","2 à 4","60 min","10 ans","Compose des mots pour marquer des points.","Place tes lettres sur le plateau pour former des mots."],
  ["Les Aventuriers du Rail","Famille","🚂","2 à 5","45 min","8 ans","Relie des villes avec des trains.","Collectionne des cartes de wagons et construis des voies ferrées."],
  ["Exploding Kittens","Cartes","🐱","2 à 5","15 min","7 ans","Un jeu de cartes décalé.","Utilise tes cartes pour éviter les cartes explosives."],
  ["Puissance 4","Réflexion","🔴","2","10 min","6 ans","Aligne quatre jetons.","Dépose un jeton à tour de rôle. Aligne quatre jetons pour gagner."],
  ["Labyrinthe","Famille","🧩","2 à 4","20 min","7 ans","Explore un labyrinthe changeant.","Déplace les couloirs et avance pour atteindre tes objectifs."],
  ["Bataille","Cartes","⚔️","2","15 min","5 ans","Un jeu de cartes classique.","Chaque joueur révèle une carte. La plus forte remporte les cartes."],
  ["Mysterium","Réflexion","👻","2 à 7","45 min","10 ans","Résous une enquête mystérieuse.","Interprète les cartes illustrées pour découvrir les personnages, lieux et objets."],
  ["Blanc-Manger Coco","Ambiance","😂","3 à 10","30 min","18 ans","Un jeu d'humour réservé aux adultes.","Complète des phrases avec des cartes réponses."]
];

const customGames = JSON.parse(localStorage.getItem("boardverseCustom") || "[]");
let favorites = JSON.parse(localStorage.getItem("boardverseFavorites") || "[]");
let currentCategory = "Tous";

const $ = id => document.getElementById(id);

function allGames() {
  return [
    ...games.map(g => ({
      name:g[0], category:g[1], icon:g[2],
      players:g[3], duration:g[4], age:g[5],
      description:g[6], rules:g[7]
    })),
    ...customGames
  ];
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;",
    '"':"&quot;", "'":"&#039;"
  })[c]);
}

function updateStats() {
  $("totalGames").textContent = allGames().length;
  $("totalCategories").textContent = 5;
  $("totalFavorites").textContent = favorites.length;
}

function render() {
  const search = $("searchInput").value.toLowerCase().trim();

  const filtered = allGames().filter(game => {
    const matchesSearch =
      game.name.toLowerCase().includes(search) ||
      game.description.toLowerCase().includes(search);

    const matchesCategory =
      currentCategory === "Tous" ||
      (currentCategory === "Favoris"
        ? favorites.includes(game.name)
        : game.category === currentCategory);

    return matchesSearch && matchesCategory;
  });

  $("gameGrid").innerHTML = filtered.map(game => `
    <article class="game-card">
      <div class="game-icon">${escapeHTML(game.icon || "🎲")}</div>
      <span class="category-tag">${escapeHTML(game.category)}</span>
      <h3>${escapeHTML(game.name)}</h3>
      <p>${escapeHTML(game.description)}</p>
      <div class="card-bottom">
        <button class="details-btn" data-details="${escapeHTML(game.name)}">
          Découvrir →
        </button>
        <button class="favorite-btn ${favorites.includes(game.name) ? "active" : ""}"
          data-favorite="${escapeHTML(game.name)}">♥</button>
      </div>
    </article>
  `).join("");

  $("emptyMessage").hidden = filtered.length !== 0;
  updateStats();
}

function showGame(name) {
  const game = allGames().find(g => g.name === name);
  if (!game) return;

  $("detailCategory").textContent = game.category;
  $("detailTitle").textContent = game.icon + " " + game.name;
  $("detailDescription").textContent = game.description;
  $("detailInfo").textContent =
    `👥 ${game.players} | ⏱️ ${game.duration} | 🎂 ${game.age}`;
  $("detailRules").textContent = game.rules;

  $("detailModal").classList.add("show");
}

function toggleFavorite(name) {
  favorites = favorites.includes(name)
    ? favorites.filter(item => item !== name)
    : [...favorites, name];

  localStorage.setItem("boardverseFavorites", JSON.stringify(favorites));
  render();
}

$("searchInput").addEventListener("input", render);

$("filters").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  currentCategory = button.dataset.category;

  document.querySelectorAll(".filter").forEach(btn =>
    btn.classList.toggle("active", btn === button)
  );

  render();
});

$("gameGrid").addEventListener("click", event => {
  const detail = event.target.closest("[data-details]");
  const favorite = event.target.closest("[data-favorite]");

  if (detail) showGame(detail.dataset.details);
  if (favorite) toggleFavorite(favorite.dataset.favorite);
});

$("addBtn").addEventListener("click", () => {
  $("addModal").classList.add("show");
});

$("addForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = $("newName").value.trim();

  if (allGames().some(g => g.name.toLowerCase() === name.toLowerCase())) {
    alert("Ce jeu existe déjà !");
    return;
  }

  customGames.push({
    name,
    category: $("newCategory").value,
    icon: "🎲",
    players: $("newPlayers").value.trim(),
    duration: $("newDuration").value.trim(),
    age: $("newAge").value.trim(),
    description: $("newDescription").value.trim(),
    rules: $("newRules").value.trim()
  });

  localStorage.setItem("boardverseCustom", JSON.stringify(customGames));

  $("addForm").reset();
  $("addModal").classList.remove("show");
  render();
});

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => {
    $(button.dataset.close).classList.remove("show");
  });
});

document.querySelectorAll(".modal").forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) modal.classList.remove("show");
  });
});

$("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("light");

  const light = document.body.classList.contains("light");
  $("themeBtn").textContent = light ? "🌙" : "☀️";

  localStorage.setItem("boardverseTheme", light ? "light" : "dark");
});

if (localStorage.getItem("boardverseTheme") === "light") {
  document.body.classList.add("light");
  $("themeBtn").textContent = "🌙";
}

render();
